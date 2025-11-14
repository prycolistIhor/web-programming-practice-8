document.addEventListener('DOMContentLoaded', () => {
  const activitiesContainer = document.getElementById('activities');
  const toggleBtns = document.querySelectorAll('.toggle-btn');
  let currentView = 'weekly';

  fetch('data.json')
    .then(res => {
      if (!res.ok) throw new Error('Failed to load data.json');
      return res.json();
    })
    .then(data => {
      renderActivities(data, currentView);

      toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          toggleBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentView = btn.dataset.view;
          renderActivities(data, currentView);
        });
      });
    })
    .catch(err => {
      console.error(err);
      activitiesContainer.innerHTML = '<p style="color: #ff6b6b; grid-column: 1 / -1;">Failed to load data.</p>';
    });

  function renderActivities(activities, view) {
    activitiesContainer.innerHTML = '';
    const period = view === 'daily' ? 'Yesterday' : 'Last Week';

    const colors = {
      'Work': '#ff8c6b',
      'Play': '#56c2e6',
      'Study': '#ff5e7d',
      'Exercise': '#4bc0a0',
      'Social': '#b18cf3',
      'Self Care': '#f8d36e'
    };

    activities.forEach(activity => {
      const timeframe = activity.timeframes[view];
      const color = colors[activity.title] || '#666';

      const card = document.createElement('div');
      card.className = 'activity-card';
      card.style.borderTop = `5px solid ${color}`;

      card.innerHTML = `
        <div class="activity-header" style="background-color: ${color};"></div>
        <div class="activity-content">
          <div class="activity-title">
            <h3>${activity.title}</h3>
            <span class="dots">...</span>
          </div>
          <p class="time-current">${timeframe.current}hrs</p>
          <p class="time-previous">${period} - ${timeframe.previous}hrs</p>
        </div>
      `;

      activitiesContainer.appendChild(card);
    });
  }
});
