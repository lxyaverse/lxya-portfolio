import React from 'react';
import { person } from '../data/site';
import Figure from './Figure';
import { Out } from './Text';

const Footer = () => (
  <footer className="foot">
    <div>
      <p className="foot-line">{person.status}</p>
      <p className="foot-links">
        <a className="link" href={`mailto:${person.email}`}>{person.email}</a>
        <Out href={person.github}>GitHub</Out>
        <Out href={person.linkedin}>LinkedIn</Out>
        <Out href={person.resume}>Resume</Out>
      </p>
    </div>
    <Figure name="phosphor" label="A small screen of dots. Draw on it with your pointer." play={false} intensity={1} className="foot-figure" />
  </footer>
);
export default Footer;
