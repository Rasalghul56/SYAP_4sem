import React, { useReducer, FormEvent, ChangeEvent } from "react";
import { z } from "zod";
import "./RegistrationForm.css";

// Zod схема (единый источник истины)
const RegistrationSchema = z.object({
  email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Некорректный email"),
  password: z.string().min(8, "Пароль должен содержать минимум 8 символов"),
  username: z.string().min(1, "Имя пользователя не может быть пустым"),
  city: z.string().min(1, "Город не может быть пустым"),
  occupation: z.string().min(1, "Выберите профессию"),
  agree: z.boolean().refine((val) => val === true, "Необходимо согласие с правилами"),
});

// Тип формы, выведенный из схемы
type IFormData = z.infer<typeof RegistrationSchema>;

// Интерфейс состояния
interface IFormState {
  currentStep: 1 | 2 | 3;
  formData: IFormData;
  errors: Partial<Record<keyof IFormData, string>>;
  isSubmitting: boolean;
}

// Типы действий
type TFormAction =
  | { type: "UPDATE_FIELD"; field: keyof IFormData; value: string | boolean }
  | { type: "SET_ERROR"; field: keyof IFormData; message: string }
  | { type: "NEXT_STEP" }
  | { type: "PREV_STEP" }
  | { type: "SUBMIT_START" }
  | { type: "SUBMIT_SUCCESS" };

// Начальное состояние
const initialState: IFormState = {
  currentStep: 1,
  formData: {
    email: "",
    password: "",
    username: "",
    city: "",
    occupation: "",
    agree: false,
  },
  errors: {},
  isSubmitting: false,
};

// Редьюсер
const registrationReducer = (state: IFormState, action: TFormAction): IFormState => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: { ...state.formData, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: undefined },
      };
    case "SET_ERROR":
      return {
        ...state,
        errors: { ...state.errors, [action.field]: action.message },
      };
    case "NEXT_STEP":
      return { ...state, currentStep: (state.currentStep + 1) as 1 | 2 | 3 };
    case "PREV_STEP":
      return { ...state, currentStep: (state.currentStep - 1) as 1 | 2 | 3 };
    case "SUBMIT_START":
      return { ...state, isSubmitting: true };
    case "SUBMIT_SUCCESS":
      return { ...state, isSubmitting: false };
    default:
      return state;
  }
};

const RegistrationForm: React.FC = () => {
  const [state, dispatch] = useReducer(registrationReducer, initialState);
  const { currentStep, formData, errors, isSubmitting } = state;

  const validateStep = (): boolean => {
    let stepSchema;
    if (currentStep === 1) {
      stepSchema = RegistrationSchema.pick({ email: true, password: true });
    } else if (currentStep === 2) {
      stepSchema = RegistrationSchema.pick({ username: true, city: true });
    } else {
      stepSchema = RegistrationSchema.pick({ occupation: true, agree: true });
    }

    const result = stepSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Partial<Record<keyof IFormData, string>> = {};
      // ИСПРАВЛЕНО: используем issues вместо errors
      result.error.issues.forEach((err: z.ZodIssue) => {
        const path = err.path[0] as keyof IFormData;
        newErrors[path] = err.message;
      });
      // Очищаем старые ошибки и записываем новые
      Object.keys(newErrors).forEach((key) => {
        dispatch({
          type: "SET_ERROR",
          field: key as keyof IFormData,
          message: newErrors[key as keyof IFormData]!,
        });
      });
      return false;
    }
    // ИСПРАВЛЕНО: очищаем ошибки для текущего шага, если валидация прошла
    const stepFields = currentStep === 1 ? ["email", "password"] :
                       currentStep === 2 ? ["username", "city"] :
                       ["occupation", "agree"];
    stepFields.forEach((field) => {
      if (errors[field as keyof IFormData]) {
        dispatch({ type: "SET_ERROR", field: field as keyof IFormData, message: "" });
      }
    });
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      dispatch({ type: "NEXT_STEP" });
    }
  };

  const handlePrev = () => {
    dispatch({ type: "PREV_STEP" });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const fieldValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    dispatch({ type: "UPDATE_FIELD", field: name as keyof IFormData, value: fieldValue });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (currentStep === 3 && validateStep()) {
      dispatch({ type: "SUBMIT_START" });
      setTimeout(() => {
        console.log("Данные формы:", formData);
        dispatch({ type: "SUBMIT_SUCCESS" });
        alert("Регистрация завершена! Данные в консоли.");
      }, 2000);
    }
  };

  const renderStep1 = () => (
    <>
      <h3>Шаг 1: Аккаунт</h3>
      <div className="form-group">
        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div className="form-group">
        <label>Пароль:</label>
        <input type="password" name="password" value={formData.password} onChange={handleChange} />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>
    </>
  );

  const renderStep2 = () => (
    <>
      <h3>Шаг 2: Профиль</h3>
      <div className="form-group">
        <label>Имя пользователя:</label>
        <input type="text" name="username" value={formData.username} onChange={handleChange} />
        {errors.username && <span className="error">{errors.username}</span>}
      </div>
      <div className="form-group">
        <label>Город:</label>
        <input type="text" name="city" value={formData.city} onChange={handleChange} />
        {errors.city && <span className="error">{errors.city}</span>}
      </div>
    </>
  );

  const renderStep3 = () => (
    <>
      <h3>Шаг 3: О себе</h3>
      <div className="form-group">
        <label>Профессия:</label>
        <select name="occupation" value={formData.occupation} onChange={handleChange}>
          <option value="">Выберите...</option>
          <option value="developer">Разработчик</option>
          <option value="designer">Дизайнер</option>
          <option value="manager">Менеджер</option>
        </select>
        {errors.occupation && <span className="error">{errors.occupation}</span>}
      </div>
      <div className="form-group">
        <label className="checkbox-label">
          <input type="checkbox" name="agree" checked={formData.agree} onChange={handleChange} />
          Согласен с правилами
        </label>
        {errors.agree && <span className="error">{errors.agree}</span>}
      </div>
    </>
  );

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      {currentStep === 1 && renderStep1()}
      {currentStep === 2 && renderStep2()}
      {currentStep === 3 && renderStep3()}

      <div className="buttons">
        {currentStep > 1 && (
          <button type="button" onClick={handlePrev} disabled={isSubmitting}>
            Назад
          </button>
        )}
        {currentStep < 3 && (
          <button type="button" onClick={handleNext} disabled={isSubmitting}>
            Далее
          </button>
        )}
        {currentStep === 3 && (
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Загрузка..." : "Зарегистрироваться"}
          </button>
        )}
      </div>
    </form>
  );
};

export default RegistrationForm;