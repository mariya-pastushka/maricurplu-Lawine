"use client";

import {useActionState} from "react";

export default function CoursePasswordForm({unlock}) {
  const [error, action, pending] = useActionState(unlock, null);

  return (
    <form className="course-password" action={action}>
      <label htmlFor="course-password">Пароль курса</label>
      <input
        id="course-password"
        name="password"
        type="password"
        inputMode="numeric"
        autoComplete="current-password"
        maxLength={6}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "course-password-error" : undefined}
      />
      {error && <span id="course-password-error" className="course-password-error" role="alert">{error}</span>}
      <button className="course-contact" type="submit" disabled={pending}>
        {pending ? "Проверяем…" : "Открыть курс"}
      </button>
    </form>
  );
}
