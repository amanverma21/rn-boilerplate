import { Dimensions } from 'react-native';

import { normalize } from '../normalize';

const mockWindow = (width: number, height: number) =>
  jest.spyOn(Dimensions, 'get').mockReturnValue({ width, height, scale: 2, fontScale: 1 });

describe('normalize', () => {
  afterEach(() => jest.restoreAllMocks());

  it('is identity at design width', () => {
    mockWindow(375, 812);
    expect(normalize(16)).toBe(16);
  });

  it('scales with the short side (works in landscape)', () => {
    mockWindow(812, 375);
    expect(normalize(16)).toBe(16);
  });

  it('caps scaling on tablets', () => {
    mockWindow(1024, 1366);
    expect(normalize(10)).toBe(13);
  });
});
