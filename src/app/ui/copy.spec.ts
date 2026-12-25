import { parseCopy } from './copy';

describe('parseCopy', () => {
  it('leaves ordinary text alone', () => {
    expect(parseCopy('Plain text')).toEqual([{ text: 'Plain text', placeholder: false }]);
  });

  it('marks missing facts', () => {
    expect(parseCopy('Reply within [[response time]].')).toEqual([
      { text: 'Reply within ', placeholder: false },
      { text: '[response time]', placeholder: true },
      { text: '.', placeholder: false },
    ]);
  });
});
