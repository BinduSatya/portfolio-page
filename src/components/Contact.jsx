import { useEffect, useRef, useState } from 'react';
import { GithubIcon } from './BrandIcons';
import PixelIcon from './PixelIcon';
import SectionTitle from './SectionTitle';
import { personalInfo } from '../data/portfolio';
import { ui, useUi } from '../lib/store';

const send = async ({ name, email, message }) => {
  const key = personalInfo.web3FormsKey;
  if (!key || key === 'YOUR_ACCESS_KEY_HERE') throw new Error('VITE_WEB3FORMS_KEY is not set in .env');
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: key, name, email, message, subject: `Portfolio Contact: Message from ${name}` }),
  });
  const result = await response.json();
  if (!result.success) throw new Error(result.message || 'The form service refused the message');
};

const Contact = ({ scene3d }) => {
  const mail = useUi('mail');
  const [sender, setSender] = useState('');
  const thanks = useRef(null);

  // The form is replaced when the letter is posted, so move focus with it.
  useEffect(() => {
    if (mail === 'sent') thanks.current?.focus({ preventScroll: true });
  }, [mail]);

  const submit = async (event) => {
    event.preventDefault();
    if (ui.get().mail === 'sending') return;
    const letter = Object.fromEntries(new FormData(event.currentTarget));
    ui.set({ mail: 'sending' });
    try {
      await send(letter);
      setSender(letter.name.trim());
      ui.set({ mail: 'sent' });
    } catch (error) {
      console.error('Contact form:', error);
      ui.set({ mail: 'error' });
    }
  };

  return (
    <section id="contact" className="relative scroll-mt-24">
      <SectionTitle title="Write to me" subtitle="Drop a letter in the box. It goes straight to my inbox." />

      <div className={`letter-row ${scene3d ? '' : 'is-flat'}`}>
        {scene3d && <div className="mailbox-space" data-anchor="mailbox" />}

        <div className="letter">
          <div className="walk on-card" data-anchor="walk-contact" aria-hidden="true" />
          {mail === 'sent' ? (
            <div ref={thanks} tabIndex={-1} role="status" className="letter-sent">
              <h3>Posted. Thank you{sender ? `, ${sender}` : ''}!</h3>
              <p>Your message is on its way to my inbox.</p>
              <button type="button" className="toy-button toy-lime" onClick={() => ui.set({ mail: 'idle' })}>
                Write another
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="letter-pair">
                <label>
                  Your name
                  <input name="name" type="text" autoComplete="name" required maxLength={100} />
                </label>
                <label>
                  Your email
                  <input name="email" type="email" autoComplete="email" required maxLength={200} />
                </label>
              </div>
              <label>
                Message
                <textarea name="message" rows={5} required maxLength={5000} />
              </label>
              {mail === 'error' && (
                <p role="alert" className="letter-error">
                  Your message was not sent, but it is still here. Try again, or email{' '}
                  <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>.
                </p>
              )}
              <button type="submit" className="toy-button toy-lime" disabled={mail === 'sending'}>
                <PixelIcon name="mail" size={20} />
                {mail === 'sending' ? 'Posting…' : 'Post letter'}
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="contact-links">
        <a href={`mailto:${personalInfo.email}`}><PixelIcon name="mail" size={22} />{personalInfo.email}</a>
        <a href={personalInfo.github} target="_blank" rel="noreferrer"><GithubIcon size={20} />GitHub</a>
        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><PixelIcon name="linkedin" size={22} />LinkedIn</a>
      </div>
    </section>
  );
};

export default Contact;
