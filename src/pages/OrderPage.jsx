import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import FormField from "../components/FormField.jsx";
import { useCart } from "../context/CartContext.jsx";
import { validateOrder } from "../utils/formValidation.js";
import { readStorage, removeStorage, saveStorage } from "../utils/storage.js";

const DRAFT_KEY = "napitochnaya-order-draft";
const emptyForm = {
  name: "",
  email: "",
  phone: "",
  topic: "",
  comment: "",
  consent: false,
};

function OrderPage({ products }) {
  const [searchParams] = useSearchParams();
  const requestedProduct = searchParams.get("product");
  const { clearCart } = useCart();
  const [formData, setFormData] = useState(() => ({
    ...emptyForm,
    ...readStorage(DRAFT_KEY, {}),
  }));
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (requestedProduct) {
      setFormData((previous) => ({
        ...previous,
        topic: String(requestedProduct),
      }));
    }
  }, [requestedProduct]);

  useEffect(() => {
    if (!isSubmitted) saveStorage(DRAFT_KEY, formData);
  }, [formData, isSubmitted]);

  function updateField(event) {
    const { name, type, value, checked } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
    setIsSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const foundErrors = validateOrder(formData);
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    // Проверяем данные формы, очищаем сохранённый черновик и корзину.
    clearCart();
    removeStorage(DRAFT_KEY);
    setFormData({ ...emptyForm });
    setIsSubmitted(true);
  }

  return (
    <section className="content-section order-section">
      <div className="page-heading">
        <p className="eyebrow">МЫ НА СВЯЗИ</p>
        <h1>Оформление заявки</h1>
        <p>
          Укажите контактные данные и расскажите, какие напитки вас интересуют.
        </p>
      </div>
      <div className="form-layout">
        <form className="order-form" onSubmit={handleSubmit} noValidate>
          <FormField
            id="order-name"
            label="Имя"
            value={formData.name}
            onChange={updateField}
            error={errors.name}
            required
            placeholder="Как к вам обращаться?"
          />
          <FormField
            id="order-email"
            type="email"
            label="Email"
            value={formData.email}
            onChange={updateField}
            error={errors.email}
            required
            placeholder="example@mail.ru"
          />
          <FormField
            id="order-phone"
            type="tel"
            label="Телефон"
            value={formData.phone}
            onChange={updateField}
            error={errors.phone}
            required
            placeholder="+7 999 123-45-67"
          />
          <div className="form-field">
            <label htmlFor="order-topic">
              Напиток или тема заявки <span className="required-mark">*</span>
            </label>
            <select
              id="order-topic"
              name="topic"
              value={formData.topic}
              onChange={updateField}
              aria-invalid={Boolean(errors.topic)}
              aria-describedby={errors.topic ? "topic-error" : undefined}
            >
              <option value="">Выберите вариант</option>
              <option value="general">Общий вопрос</option>
              <option value="cart">Заказ напитков из корзины</option>
              {products.map((product) => (
                <option key={product.id} value={String(product.id)}>
                  {product.title}
                </option>
              ))}
            </select>
            {errors.topic && (
              <span id="topic-error" role="alert" className="field-error">
                {errors.topic}
              </span>
            )}
          </div>
          <FormField
            id="order-comment"
            as="textarea"
            label="Комментарий"
            value={formData.comment}
            onChange={updateField}
            error={errors.comment}
            required
            placeholder="Что вы хотите заказать или уточнить?"
          />
          <div className="consent-field">
            <label>
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={updateField}
              />{" "}
              Я согласна/согласен на обработку указанных данных.
            </label>
            {errors.consent && (
              <span role="alert" className="field-error">
                {errors.consent}
              </span>
            )}
          </div>
          <button type="submit" className="button button-primary">
            Отправить заявку
          </button>
          {isSubmitted && (
            <p className="success-message" role="status">
              Данные заявки проверены. Спасибо! Корзина очищена.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default OrderPage;
