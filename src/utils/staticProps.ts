import { CURRENT_GENERATION } from '@/constants';
import { RecruitScheduleArray } from '@/types/dto';

const isBuildPhase = process.env.NEXT_PHASE === 'phase-production-build';
const isRegeneratingOnServer = process.env.NODE_ENV === 'production' && !isBuildPhase;

const keepLastPageOnError = (error: unknown): null => {
  if (isRegeneratingOnServer) {
    throw error;
  }

  return null;
};

export const fetchRecruitScheduleArrayForStaticProps =
  async (): Promise<RecruitScheduleArray | null> => {
    const recruitScheduleResponse = await fetch(
      `${process.env.BASE_URL}/api/applications/schedule/${CURRENT_GENERATION}`,
    ).catch(keepLastPageOnError);

    if (!recruitScheduleResponse || recruitScheduleResponse.status === 404) {
      return null;
    }

    if (!recruitScheduleResponse.ok) {
      return keepLastPageOnError(
        new Error(`모집 일정 조회 실패: ${recruitScheduleResponse.status}`),
      );
    }

    const recruitScheduleBody = await recruitScheduleResponse.json().catch(keepLastPageOnError);

    return recruitScheduleBody?.data ?? null;
  };
