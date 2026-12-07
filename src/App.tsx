import { DEFAULT_DURATION, SOUNDTRACK, TITLE } from './config';
import { StoryPlayer } from './deck';
import { slides } from './story';

export const App = () => (
  <StoryPlayer title={TITLE} slides={slides} defaultDuration={DEFAULT_DURATION} soundtrack={SOUNDTRACK} />
);
