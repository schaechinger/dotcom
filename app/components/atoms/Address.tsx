import { useLocale, useTranslations } from 'next-intl';

import type { LocaleCode } from '@lib/router';

const Address = () => {
  const t = useTranslations('general.address');
  const locale = useLocale() as LocaleCode;

  let address = (
    <>
      An der Ottosäule 16<br />
      85521 Ottobrunn
    </>
  );

  if ('2027-03-01' < new Date().toISOString()) {
    address = (
      <>
        Therese-Giehse-Allee 85<br />
        81739 München
      </>
    );
  }

  return (
    <>
      Manuel Schächinger<br />
      {address}
      {'de' !== locale ? <><br />{t('germany')}</> : null}
    </>
  );
};

export default Address;
