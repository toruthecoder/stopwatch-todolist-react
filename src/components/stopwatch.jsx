import { useState, useEffect, useRef } from 'react';

function StopWatch() {

    // Variables
    const [isRunning, setIsRunning] = useState(false);
    const [elapsedTime, setElapsed] = useState(0);
    const startTime = useRef(0);
    const watchWork = useRef(null);
    
    // Use Effect
    useEffect(() => {
    
        if(isRunning){
            watchWork.current = setInterval(() => {
                setElapsed(Date.now() - startTime.current);
            }, 10)
        }

        return(()=> {
            clearInterval(watchWork.current)
        })
    
    }, [isRunning])
    
    // Functions
    function start(){
        setIsRunning(true);
        startTime.current = Date.now() - elapsedTime;        
    }

    function stop(){
        setIsRunning(false);
    }

    function reset(){
        setElapsed(0);
        setIsRunning(false)
    }

    function formatTime(){
        // let hours = Math.floor(elapsedTime / (1000 * 60 *60));
        let min = Math.floor(elapsedTime / (1000 * 60) % 60);
        let sec = Math.floor(elapsedTime / (1000) % 60);
        let milisec = Math.floor((elapsedTime % 1000) / 10);
        
        // hours = String(hours).padStart(2, '0');
        min = String(min).padStart(2, '0');
        sec = String(sec).padStart(2, '0');
        milisec = String(milisec).padStart(2, '0');

        return `${min} : ${sec} : ${milisec}`;
    }
    
    return (
        <>
            <div className="stopWatch">
                <span className = 'time'>
                    {formatTime()}
                </span>

                <div className="buttons">
                    <button onClick = {start}>Start</button>
                    <button onClick = {stop}>Stop</button>
                    <button onClick = {reset}>Reset</button>
                </div>
            </div>
        </>
    )
}

export default StopWatch