import {useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  // let counter =15 // iss tarike se beshak variable update hoga/ho rha hoga internally but UI mein reflect ni hoga (state or UI ka sync ni hota)

  // useState hook ek hi parrtticualr peice of work krke deta hai ki/iski functionlity yhi hai ki kisi variable ki satte ko live update krta hai UI mein , state or UI ko sync rkhata h, jha jha wo variable use ho rkha hota hai UI mein wha wha aurtomaticaly change proprogate kar deta hai tahts'why React,hence live value update hojatii UI MEIN us varible ki(currnet statte)
  // useState defualt inital value leta hai us variable ki kuch bhi(any) {right side}
  // badle mein first index pe wo variable deta hai and second index pe ek method/func jo uss variable ke state ko control krta/hota h koi bhi change krna ho toh  {left side}
  // array destuctuing is beeing used here
  const [counter,setCounter]  =useState(15)  
  //It's best practice in React to use const for useState variables.
  //You're not declaring a single variable called counter.
  //You're just destructuring an array returned by useState.
  //You're not changing the value of counter directly — you are calling setCounter to update the state, which React handles internally.
  //there is no need for let coz You don’t reassign counter or setCounter.
  //const gives clarity and prevents accidental reassignment.
  //You're not changing counter directly, React does that internally via setCounter.
  //const only prevents reassignment, not internal updates handled by setCounter function by React.

  const incrementFunc =()=>{
    // counter++
    // console.log(counter);
    setCounter(counter +1) // setCounter method ko value do jo update karni hai/jissesye update karni h us variable ki
    // setCounter(counter++) // will not work properly as counter++ return the old value afterwhich it incrmensts
    // setCounter(++counter) // will work but no need consfusing

    //React state(varible) updates may be asynchronous, so when you need to update state based on the previous value, use a function like this:
    // setCounter(prev=>prev+1) // BEST WAY
    // setCounter(prev=>(prev+1)) // implicit return
    // setCounter((prev)=>{  // explicit return
    //   return prev+1
    // })

    
  }
  const decrementFunc =()=>{
    // counter--
    // console.log(counter);
    if(counter>0) setCounter(counter-1)

    
    
  }

  const incrementFuncExtra =()=>{
    counter++
    console.log(counter);

    document.querySelector('h1').innerHTML=`Counter value : ${counter}`
    // ye toh hum whi pure vanilla js wlaein method pe aagye ki manually pakad ke sasre ui elemenst ka refe jah wo variable use hua hia uska innerHTML replace/set kar rhien hai current variable ki value ke saath // BAD
    // NOTE : UI mein variable ki value atomatic update hona/live update hona ui mein(possible with react only not vanilla js) or kisi ke eleemnt ki jha wo variable use ho rha hai jaake innerHTML set/replace us updated value ke ssath(usally we do in vanilaa JS/lenegth/painful) krna alag chiz h
    // hence UI updateion ko react control krta h (state or UI ko sync krdeta)
    
  }

  const incrementFunc2=()=>{
    // setCounter(counter+1)
    // setCounter(counter+1)
    // yha par expected output +2 se incremnt hona tha but +1 se hi hoga say 15 se 16 hi hoga not 17 coz React batches state updates for performance.. In setCounter(counter + 1), both lines are reading the same stale value of counter, so both do:
    // setCounter(15 + 1); // => setCounter(16)
    // setCounter(15 + 1); // => setCounter(16)

    // hence functional update is preffreed/BEST when Calling setCounter multiple times in a row,Inside async logic,Inside setTimeout / setInterval(in genrally best practice)  
    setCounter(prev=>prev+1) // prev = 15 =>setCounter(16)
    setCounter(prev=>prev+1) // prev = 16 =>setCounter(17)
    // now output 17 coz each update gets the latest value, not a stale one(preDefined static  default value)

    //NOTE : setCounter can take either:
    //1.A value directly (e.g., setCounter(counter + 1)), or
    //2. A callback function that receives the previous state(its value) and returns the new state(its value) (e.g., setCounter(prev => prev + 1))
  }

  return (
    <>
    <button onClick={incrementFunc} >incrememt</button>
    {/* <button onClick={incrementFuncExtra} >incrememt</button> */}
    <br />
    <button onClick={decrementFunc}>decrement</button>

    <button onClick={incrementFunc2}>incrememt +2</button>
      <h1>Counter value : {counter}</h1>
      <h2>Counter value : {counter}</h2>
      <h3>Counter value : {counter}</h3>
      <h4>Counter value : {counter}</h4>
    </>
  )
}

export default App
