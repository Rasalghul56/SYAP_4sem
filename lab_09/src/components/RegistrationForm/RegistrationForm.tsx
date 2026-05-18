import React, { useReducer} from "react";
import type { FormEvent, ChangeEvent } from "react";
import { z } from "zod";
import "./RegistrationForm.css";

// Эта схема только для регистрации (упрощённая)
const RegisterSchema = z.object({
  email: z.string().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Некорректный email"),
  password: z.string().min(8, "Пароль должен содержать минимум 8 символов"),
  username: z.string().min(1, "Имя пользователя не может быть пустым"),
  city: z.string().min(1, "Город не может быть пустым"),
  occupation: z.string().min(1, "Выберите профессию"),
  agree: z.boolean().refine((val) => val === true, "Необходимо согласие с правилами"),
});

type FormData = z.infer<typeof RegisterSchema>;

interface State {
  currentStep: 1 | 2 | 3;
  formData: FormData;
  errors: Partial<Record<keyof FormData, string>>;
  isSubmitting: boolean;
}

type Action =
  | { type: "UPDATE_FIELD"; field: keyof FormData; value: string | boolean }
  | { type: "SET_ERROR"; field: keyof FormData; message: string }
  | { type: "NEXT_STEP" }
  | { type: "PREV_STEP" }
  | { type: "SUBMIT_START" }
  | { type: "SUBMIT_SUCCESS" };

const initialState: State = {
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

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: { ...state.formData, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: undefined },
      };
    case "SET_ERROR":
      return { ...state, errors: { ...state.errors, [action.field]: action.message } };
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

interface RegistrationFormProps {
  onSuccess: (email: string) => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSuccess }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { currentStep, formData, errors, isSubmitting } = state;

  const validateStep = (): boolean => {
    let stepSchema;
    if (currentStep === 1) {
      stepSchema = RegisterSchema.pick({ email: true, password: true });
    } else if (currentStep === 2) {
      stepSchema = RegisterSchema.pick({ username: true, city: true });
    } else {
      stepSchema = RegisterSchema.pick({ occupation: true, agree: true });
    }

    const result = stepSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Partial<Record<keyof FormData, string>> = {};
      result.error.issues.forEach((err) => {
        const path = err.path[0] as keyof FormData;
        newErrors[path] = err.message;
      });
      Object.keys(newErrors).forEach((key) => {
        dispatch({ type: "SET_ERROR", field: key as keyof FormData, message: newErrors[key as keyof FormData]! });
      });
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) dispatch({ type: "NEXT_STEP" });
  };

  const handlePrev = () => dispatch({ type: "PREV_STEP" });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const fieldValue = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    dispatch({ type: "UPDATE_FIELD", field: name as keyof FormData, value: fieldValue });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (currentStep === 3 && validateStep()) {
      dispatch({ type: "SUBMIT_START" });
      setTimeout(() => {
        console.log("Регистрация:", formData);
        dispatch({ type: "SUBMIT_SUCCESS" });
        onSuccess(formData.email);
      }, 1000);
    }
  };

  const renderStep1 = () => (
    <>
      <h3>Регистрация - Шаг 1</h3>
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
      <h3>Регистрация - Шаг 2</h3>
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
      <h3>Регистрация - Шаг 3</h3>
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
        {currentStep > 1 && <button type="button" onClick={handlePrev} disabled={isSubmitting}>Назад</button>}
        {currentStep < 3 && <button type="button" onClick={handleNext} disabled={isSubmitting}>Далее</button>}
        {currentStep === 3 && <button type="submit" disabled={isSubmitting}>{isSubmitting ? "..." : "Зарегистрироваться"}</button>}
      </div>
    </form>
  );
};

export default RegistrationForm;