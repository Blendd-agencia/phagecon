'use client';
import { useState, useEffect } from 'react';
import { events, jobs } from '../content/updates';
export function EventBrowser() {
  const [filter, setFilter] = useState('All');
  useEffect(() => {
    const sync = () => {
      const query = new URLSearchParams(location.search).get('filter');
      setFilter(query === 'training' ? 'Training' : query === 'event' ? 'Event' : 'All');
    };
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  const shown = events.filter((e) => filter === 'All' || e.kind === filter);
  const training = filter === 'Training';
  return (
    <>
      <div className="filter-list" aria-label="Filter programme">
        {['All', 'Event', 'Training'].map((v) => (
          <button
            key={v}
            aria-pressed={filter === v}
            onClick={() => {
              const url = new URL(location.href);
              if (v === 'All') url.searchParams.delete('filter');
              else url.searchParams.set('filter', v.toLowerCase());
              url.hash = 'programme';
              history.pushState(null, '', url);
              setFilter(v);
            }}
          >
            {v === 'All' ? 'All formats' : v === 'Event' ? 'Events' : v}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {shown.length ? (
          shown.map((e) => (
            <article className="programme-item" key={e.id}>
              <time dateTime={e.date}>{e.date}</time>
              <div>
                <span>
                  {e.kind} · {e.location}
                </span>
                <h3>{e.title}</h3>
                <p>{e.description}</p>
              </div>
              <a href={e.url} className="text-link">
                {e.kind === 'Training' ? 'Register' : 'Meet us at the event'} ↗
              </a>
            </article>
          ))
        ) : (
          <div className="programme-empty">
            <span className="empty-number" aria-hidden="true">
              ↗
            </span>
            <div>
              <h3>
                {training
                  ? 'Upcoming training sessions'
                  : filter === 'Event'
                    ? 'Where to meet PHAGECON'
                    : 'Events and training calendar'}
              </h3>
              <p>
                {training
                  ? 'We’ll publish new training dates here as soon as they’re confirmed. If your team needs training on a specific topic, tell us what you have in mind.'
                  : filter === 'Event'
                    ? 'We’ll share details of the events and trade shows where you can meet the PHAGECON team once our participation is confirmed.'
                    : 'We’ll share upcoming events and training dates here as soon as they’re confirmed.'}
              </p>
              <a className="text-link" href={training ? '/quotation?service=training' : '/contacts'}>
                {training ? 'Discuss your training needs' : 'Contact our team'} ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
export function JobBrowser() {
  return (
    <div className="job-list">
      {jobs.length ? (
        jobs.map((j) => (
          <details key={j.id} className="job-opening">
            <summary>
              <span>
                <h3>{j.title}</h3>
                <small>
                  {j.location} · {j.department}
                </small>
              </span>
              <b>View details +</b>
            </summary>
            <div>
              <h4>About the role</h4>
              <p>{j.about}</p>
              <h4>Requirements</h4>
              <ul>
                {j.requirements.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <h4>What we offer</h4>
              <ul>
                {j.offer.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <a href="#application" className="button">
                Apply for this role ↓
              </a>
            </div>
          </details>
        ))
      ) : (
        <div className="job-empty">
          <p className="section-kicker">Stay open to possibilities</p>
          <h3>Your next role could start with a conversation.</h3>
          <p>
            Current vacancies will be listed here when published. You can share your profile through a
            spontaneous application.
          </p>
          <a href="#application" className="text-link">
            Introduce yourself ↓
          </a>
        </div>
      )}
    </div>
  );
}
