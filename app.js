async function sendToTelegram() {
  const phone = document.getElementById('phone').value.trim();
  
  if (!phone) {
    alert("Пожалуйста, введите свой номер телефона!");
    return;
  }

  // данные твоего бота
  const token = "8246150536:AAFxGxuvpTzi_8_OH3Qp8TDhm5lKodMpvfQ";
  const chat_id = "6635199967";

  // сообщение, которое придёт тебе в Telegram
  const message = `📢 У вас новый пользователь!\n📞 Номер: ${phone}`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chat_id,
        text: message
      })
    });

    if (response.ok) {
      alert("✅ Номер успешно отправлен!");
    } else {
      alert("⚠️ Ошибка при отправке. Проверь токен или chat_id.");
    }
  } catch (error) {
    alert("❌ Ошибка соединения. Проверь интернет или Telegram API.");
  }
}