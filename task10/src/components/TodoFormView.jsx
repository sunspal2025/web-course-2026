export default function TodoFormView({ text, setText, error, submit }) {
  return (
    <>
      <form onSubmit={submit} noValidate>
        <label htmlFor="task-input">Новая задача</label>
        <input
          id="task-input"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Что нужно сделать?"
          maxLength={500}
          aria-invalid={Boolean(error)}
          aria-describedby="form-error"
        />
        <button>Добавить</button>
      </form>
      <p id="form-error" role="alert" className="error">
        {error}
      </p>
    </>
  );
}
