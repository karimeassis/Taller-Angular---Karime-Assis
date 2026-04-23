import { Serie } from './serie.model';

describe('Serie', () => {
  it('should create an instance', () => {
    expect(
      new Serie(
        1,
        'Breaking Bad',
        'AMC',
        5,
        'Test description',
        'https://example.com',
        'https://example.com/poster.jpg'
      )
    ).toBeTruthy();
  });
});
