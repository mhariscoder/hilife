const NoSeatingObject = (props) => {
    return (
        <>
            <div className={`shape ${props.shapeStyle}`} style={{
                backgroundColor: props.selectedColor,
                transform: `scale(${props.canvasZoom})`,
                }}>
                <div className='shape-content'>
                {props.noSeatingText} {props.noSeatingSymbol} <br/>
                {props.numberOfTickets} Tickets <br/>
                <div dangerouslySetInnerHTML={{__html: props.fromToText}}></div>
                </div>
            </div>
        </>
    );
}

export default NoSeatingObject;