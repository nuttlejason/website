'use strict';
const from = new URL(location.href).searchParams.get('from');
if (from) {
  const backLink = document.querySelector('.project-detail .back-link');
  const destination = new URL(backLink.href);
  destination.searchParams.set('type', from);
  backLink.href = destination.href;
}
