import React, { useState } from 'react';
import './App.css';
import Button from './components/ui/Button/Index';
import Input from './components/ui/Input/Index';
import Badge from './components/ui/Badge/Index';
import LayoutCard from './components/ui/LayoutCard/Index';

function App() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isChecked, setIsChecked] = useState(false);

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    setEmailError('');
    setIsChecked(false);
  };

  const handleCheck = () => {
    if (!email) {
      setEmailError('Введите email');
      setIsChecked(false);
      return;
    }
    
    if (!email.includes('@')) {
      setEmailError('Email должен содержать символ @');
      setIsChecked(false);
    } else if (!email.includes('.') || email.indexOf('.') < email.indexOf('@') + 2) {
      setEmailError('Введите корректный домен');
      setIsChecked(false);
    } else {
      setEmailError('');
      setIsChecked(true);
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '900px', margin: '0 auto', background: '#f0f2f5', minHeight: '100vh' }}>
      <h1 style={{ marginBottom: '30px' }}>Лабораторная работа №5</h1>
      <h2 style={{ marginBottom: '30px', fontSize: '18px', fontWeight: 'normal', color: '#666' }}>UI Kit для системы мониторинга</h2>

      {/* Пример с кнопками */}
      <LayoutCard 
        title="Компонент Button" 
        footer={<Badge color="blue" text="4 варианта" />}
      >
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Button variant="primary" size="small">Primary Small</Button>
          <Button variant="primary" size="medium">Primary Medium</Button>
          <Button variant="primary" size="large">Primary Large</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="danger">Danger</Button>
          <Button isLoading>Загрузка</Button>
          </div>
      </LayoutCard>

      {/* Пример с полем email */}
      <LayoutCard title="Компонент Input">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <Input
            label="Email"
            placeholder="user@example.com"
            value={email}
            onChange={handleEmailChange}
            error={emailError}
            isFullWidth
          />
          <Button 
            variant="primary" 
            size="medium"
            onClick={handleCheck}
          >
            Проверить email
          </Button>
          {isChecked && (
            <div style={{ 
              padding: '10px', 
              background: '#d4edda', 
              borderRadius: '6px',
              color: '#155724'
            }}>
              ✓ Email корректный
            </div>
          )}
        </div>
      </LayoutCard>

      {/* Пример с бейджами */}
      <LayoutCard title="Компонент Badge">
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Badge color="green" text="Online" />
          <Badge color="red" text="Offline" />
          <Badge color="orange" text="Pending" />
          <Badge color="blue" text="Admin" />
        </div>
      </LayoutCard>
    </div>
  );
}

export default App;