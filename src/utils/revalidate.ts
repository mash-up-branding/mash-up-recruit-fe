/**
 * getStaticProps에서 데이터 조회가 실패했을 때의 처리.
 *
 * - 운영 서버에서 페이지를 재생성하는 중이면 에러를 던진다. Next.js가 마지막으로 성공한 페이지를
 *   유지하므로, API가 잠깐 실패해도 정상 화면이 빈 화면으로 덮어써지지 않는다.
 * - 빌드 중이거나 개발 서버면 null을 반환한다. 여기서 던지면 빌드(배포) 전체가 실패한다.
 */
export const keepLastPageOnError = (error: unknown): null => {
  const isBuilding = process.env.NEXT_PHASE === 'phase-production-build';

  if (process.env.NODE_ENV === 'production' && !isBuilding) {
    throw error;
  }

  return null;
};
