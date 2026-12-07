import * as React from 'react';

interface EmailTemplateProps {
    map: URL;
    firstName: string;
    lastName: string;
    continent: string;
    country: string;
    birthdate: string;
    birthtime:string;
    parentOne: string;
    parentTwo: string;
}

export function EmailTemplate({ firstName, lastName, continent, country, birthdate, birthtime, parentOne, parentTwo }: EmailTemplateProps) {
  return (
    <div>
      <h1>{firstName}'s New Beginning</h1>
      <div className='map-img'></div>
      <div className='email-detail-line'>
        <p className='email-detail'>{firstName}, {lastName}</p>
        <p className='email-detail'>{country}, {continent}</p>
        <p className='email-detail'>{birthdate}, {birthtime}</p>
        <p className='email-detail'>{parentOne}, {parentTwo}</p>
      </div>
      <div className='email-saluatation'>
        <p></p>
        <div className='email-poem-section'>
            <h2 className='poem-title'>Go to the Limits of Your Longing</h2>
            <p className='poem'>`
                God speaks to each of us as he makes us,
                then walks with us silently out of the night.

                These are the words we dimly hear:

                You, sent out beyond your recall,
                go to the limits of your longing.
                Embody me.

                Flare up like flame
                and make big shadows I can move in.

                Let everything happen to you: beauty and terror.
                Just keep going. No feeling is final.
                Don’t let yourself lose me.

                Nearby is the country they call life.
                You will know it by its seriousness.

                Give me your hand.
            `</p>
            <caption className='poem-attribution'>— Rainer Maria Rilke, <em>Book of Hours</em> I, 59, translated by Anita Barrows and Joanna Macy. The original German can be found <a href='http://rainer-maria-rilke.de/05a059gottsprichtnur.html'>here</a>.</caption>
        </div>
      </div>

    </div>
  );
}