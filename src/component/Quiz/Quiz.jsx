import React, { useRef, useState } from 'react'
import { data } from '../../assets/data';
import './Quiz.css'

const Quiz = () => {

    let [index, setindex] = useState(0);
    let [ques, setques] = useState(data[index]);
    let [lock, setlock] = useState(false);
    let [score,setscore] = useState(0);
    let [result,setresult] = useState(0);
    
    let Option1 = useRef(null);
    let Option2 = useRef(null);
    let Option3 = useRef(null);
    let Option4 = useRef(null);

let option_array = [Option1,Option2,Option3,Option4];


    const checkans = (e, ans) => {
        if (lock === false) {
            if (ques.ans === ans) {
                e.target.classList.add("correct");
                setlock(true);
                setscore(prev=>prev+1);
            }
            else {
                e.target.classList.add("wrong");
                setlock(true);
                option_array[ques.ans-1].current.classList.add("correct");
            }
        }

    }

    const Next =()=>{

        if(lock === true){
            if(index === data.length-1){
                setresult(true);
                return 0;
            }
            setindex(++index);
            setques(data[index]);
            setlock(false);
            option_array.map((option)=>{
                option.current.classList.remove("wrong");
                option.current.classList.remove("correct");
                return null;
            })
        }
    }
    const reset = ()=>{
        setindex(0);
        setques(data[0]);
        setscore(0);
        setlock(false);
        setresult(false);
    }

    return (
        <div className='container'>
            <h1>Quiz App</h1>
            <hr />
            {result?<></>:
            <>
            <h2>{index + 1}.{ques.question}</h2>
            <ul>
                <li ref={Option1} onClick={(e) => { checkans(e, 1) }}>{ques.option1}</li>
                <li ref={Option2} onClick={(e) => { checkans(e, 2) }}>{ques.option2}</li>
                <li ref={Option3} onClick={(e) => { checkans(e, 3) }}>{ques.option3}</li>
                <li ref={Option4} onClick={(e) => { checkans(e, 4) }}>{ques.option4}</li>
            </ul>
            <button onClick={()=>{Next()}}>Next</button>
            <div className='index' > {index+1} of {data.length} questins</div>
            </>
            }
            {result?<> <h2>You Scored {score} out of {data.length}</h2>
            <button onClick={reset}>Reset</button></>:<></>}
           
        </div>
    )
}

export default Quiz
