function ContactsPage() {
  return (
    <section className="content-section contact-section">
      <p className="eyebrow">НАПИШИ НАМ</p>
      <h1>Контакты</h1>
      <p className="contact-intro">
        Есть вопросы о напитках или ассортименте? Свяжитесь с нами удобным
        способом.
      </p>

      <div className="contact-details">
        <div className="contact-item">
          <h2>Электронная почта</h2>
          <a href="mailto:hello@napitochnaya.example">
            hello@napitochnaya.example
          </a>
        </div>

        <div className="contact-item">
          <h2>Телефон</h2>
          <p>+7 (000) 000-00-00</p>
        </div>

        <div className="contact-item">
          <h2>Адрес</h2>
          <p>г. Москва, ул. Кофейная, д. 7</p>
        </div>

        <div className="contact-item">
          <h2>Время работы</h2>
          <p>Пн–Пт: 10:00–20:00</p>
          <p>Сб–Вс: 11:00–19:00</p>
        </div>
      </div>
    </section>
  );
}

export default ContactsPage;
