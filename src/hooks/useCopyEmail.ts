import { useCallback, useEffect, useRef, useState } from 'react';

export function useCopyEmail() {
  const [toastMessage, setToastMessage] = useState('');
  const [visible, setVisible] = useState(false);
  const hideTimerRef = useRef<number | null>(null);
  const clearTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
      if (clearTimerRef.current !== null) window.clearTimeout(clearTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (hideTimerRef.current !== null) window.clearTimeout(hideTimerRef.current);
    if (clearTimerRef.current !== null) window.clearTimeout(clearTimerRef.current);
    setToastMessage(message);
    setVisible(true);
    hideTimerRef.current = window.setTimeout(() => {
      setVisible(false);
      clearTimerRef.current = window.setTimeout(() => {
        setToastMessage('');
      }, 220);
    }, 2400);
  }, []);

  const copyEmail = useCallback(
    async (email: string) => {
      let copied = false;
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch {
        try {
          const field = document.createElement('textarea');
          field.value = email;
          field.readOnly = true;
          field.tabIndex = -1;
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.appendChild(field);
          field.select();
          copied = document.execCommand('copy');
          field.remove();
        } catch {
          copied = false;
        }
      }
      showToast(
        copied
          ? '이메일 주소가 복사되었습니다.'
          : '복사에 실패했습니다. wnstn2228@naver.com을 직접 복사해 주세요.'
      );
    },
    [showToast]
  );

  return { toastMessage, visible, copyEmail };
}
