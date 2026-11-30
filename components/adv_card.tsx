import { ReactElement } from 'react';

export default function AdvCard({cardIcon, id,  cardClass, cardHeading, cardText, visible}: {cardIcon:React.ReactNode, cardClass?: string, cardHeading: string, cardText: string, visible: string, id?: string}): ReactElement {
    return(
        <div id={id} className={`adv-card ${visible}`}>
            <div className={`card-icon ${cardClass}`}>{cardIcon}</div>
            <div className='card-heading'><h3>{cardHeading}</h3></div>
            <div className='card-text'>{cardText}</div>
        </div>
    );
}