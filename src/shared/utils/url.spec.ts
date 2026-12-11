import { getCurrentActId } from './url';

describe('getCurrentActId', () => {
  it('일반 쿼리 파라미터에서 act_id를 추출한다', () => {
    expect(
      getCurrentActId(
        'https://act.hoyolab.com/ys/event/signin-sea-v3/index.html?act_id=e202102251931481',
      ),
    ).toBe('e202102251931481');
  });

  it('해시 라우트 쿼리 파라미터에서 act_id를 추출한다 (쁘띠플래닛)', () => {
    expect(
      getCurrentActId(
        'https://act.hoyolab.com/planet/mx-community/signin/index.html?bbs_theme=dark&bbs_theme_device=1#/pages/index?act_id=e202611201450041&biz=planet',
      ),
    ).toBe('e202611201450041');
  });

  it('act_id가 없으면 빈 문자열을 반환한다', () => {
    expect(
      getCurrentActId(
        'https://act.hoyolab.com/planet/mx-community/signin/index.html#/pages/index?biz=planet',
      ),
    ).toBe('');
  });
});
