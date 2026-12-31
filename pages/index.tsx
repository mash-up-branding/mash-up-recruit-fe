import {
  HomeLayout,
  RecruitingDetailNavigation,
  RecruitingProcess,
  WelcomeHero,
  RecruitingOpenHero,
  RecruitingPeriod,
  RecruitingRemainder,
} from '@/components';
import { STATIC_PAGE_REVALIDATE_SECONDS } from '@/constants';

import { useAOS } from '@/hooks';
import { RecruitScheduleArray } from '@/types/dto';
import {
  generateRecruitSchedule,
  getRecruitingProgressStatusFromRecruitingPeriod,
  hasRecruitScheduleDates,
  RECRUITING_PERIOD_EVENTS,
} from '@/utils/date';
import type { RecruitingProgressStatus } from '@/utils/date';
import { fetchRecruitScheduleArrayForStaticProps } from '@/utils/staticProps';
import { GetStaticProps } from 'next';
import { useEffect, useState } from 'react';

interface HomeProps {
  recruitScheduleArray: RecruitScheduleArray;
}

const Home = ({ recruitScheduleArray }: HomeProps) => {
  useAOS();

  const recruitSchedule = generateRecruitSchedule(recruitScheduleArray);
  const hasRecruitingPeriod = hasRecruitScheduleDates(recruitSchedule, RECRUITING_PERIOD_EVENTS);
  const hasAllRecruitScheduleDates = hasRecruitScheduleDates(recruitSchedule);

  const [recruitingProgressStatus, setRecruitingProgressStatus] = useState<
    RecruitingProgressStatus | 'NOT_INITIALIZED'
  >('NOT_INITIALIZED');

  useEffect(() => {
    setRecruitingProgressStatus(
      getRecruitingProgressStatusFromRecruitingPeriod({
        date: new Date(),
        recruitSchedule,
      }),
    );
  }, [recruitSchedule]);

  return (
    <>
      {recruitingProgressStatus === 'PREVIOUS' && (
        <RecruitingRemainder recruitSchedule={recruitSchedule} />
      )}
      {recruitingProgressStatus !== 'PREVIOUS' && (
        <HomeLayout visibility={recruitingProgressStatus !== 'NOT_INITIALIZED'}>
          <WelcomeHero />
          {hasRecruitingPeriod && (
            <>
              <RecruitingOpenHero recruitSchedule={recruitSchedule} />
              <RecruitingPeriod recruitSchedule={recruitSchedule} />
            </>
          )}
          {hasAllRecruitScheduleDates && <RecruitingProcess recruitSchedule={recruitSchedule} />}
          <RecruitingDetailNavigation />

          {/* {isOpenNotRecruitMentModal && (
            <NotRecruitmentPeriod setIsOpenModal={setIsOpenNotRecruitmentModal} />
          )} */}
        </HomeLayout>
      )}
    </>
  );
};

export default Home;

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const recruitScheduleArray = await fetchRecruitScheduleArrayForStaticProps();

  return {
    props: { recruitScheduleArray: recruitScheduleArray ?? [] },
    revalidate: STATIC_PAGE_REVALIDATE_SECONDS,
  };
};
