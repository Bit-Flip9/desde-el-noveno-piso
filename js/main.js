(() => {
  const year = document.querySelector('[data-current-year]');
  if (year) year.textContent = new Date().getFullYear();

  const weather = document.querySelector('#weather-status');
  if (weather) {
    fetch('https://api.open-meteo.com/v1/forecast?latitude=10.0218543&longitude=-84.1926695&current=temperature_2m,weather_code&timezone=America%2FCosta_Rica')
      .then((response) => {
        if (!response.ok) throw new Error('No fue posible consultar el clima.');
        return response.json();
      })
      .then((data) => {
        weather.textContent = `${data.current.temperature_2m} ${data.current_units.temperature_2m} en Desamparados de Alajuela`;
      })
      .catch(() => { weather.textContent = 'Clima no disponible en este momento.'; });
  }
})();

if (window.jQuery) $(function () {
  const $button = $('#backToTop');
  $(window).on('scroll', function () { $button.toggle($(this).scrollTop() > 450); });
  $button.on('click', function () { $('html, body').animate({ scrollTop: 0 }, 350); });
  $('.card').on('mouseenter focusin', function () { $(this).addClass('shadow-lg'); })
    .on('mouseleave focusout', function () { $(this).removeClass('shadow-lg'); });
});

function horario() { const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Costa_Rica', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()); const day = parts.find(p => p.type === 'weekday').value; const hour = Number(parts.find(p => p.type === 'hour').value); const el = document.querySelector('#open-status'); if (el) el.textContent = ['Mon', 'Thu', 'Fri', 'Sat', 'Sun'].includes(day) && hour >= 18 ? 'Abierto ahora' : 'Cerrado ahora'; } horario(); setInterval(horario, 60000);
