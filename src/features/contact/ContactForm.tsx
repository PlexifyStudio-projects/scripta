import type { SubmitEvent } from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button/Button';
import { site } from '@/config/site';
import { buildMailto } from '@/features/contact/buildMailto';

export function ContactForm() {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = buildMailto(site.email, { name, organization, message });
    setOpened(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="contact-form__field">
        Your name
        <input
          required
          autoComplete="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
        />
      </label>
      <label className="contact-form__field">
        Organization
        <input
          required
          autoComplete="organization"
          value={organization}
          onChange={(event) => {
            setOrganization(event.target.value);
          }}
        />
      </label>
      <label className="contact-form__field">
        What would you like to see?
        <textarea
          rows={5}
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
          }}
        />
      </label>
      <p>Please leave out patient information.</p>
      <Button type="submit">Write the email</Button>
      <p role="status">
        {opened
          ? `Your email app should be open with the message ready. If it isn’t, write to ${site.email}.`
          : 'This opens your email app. Nothing is sent until you send it.'}
      </p>
    </form>
  );
}
