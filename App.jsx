import { useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {InputBox} from './components/index.js'
import useCurrencyInfo from '../hooks/useCurrencyInfo.js'
function App() {
  const [amount,setAmount] = useState(0);
  const [to,setTo]=useState("inr");
  const [from,setFrom]=useState("usd");
  const [convertedAmount,setConvertedAmount]=useState(0);
  const currencyInfo=useCurrencyInfo(from);
  const options=Object.keys(currencyInfo);
  const convert=()=>{
    setConvertedAmount(amount*currencyInfo[to]);
  }
  const swap=()=>{
   setFrom(to);
   setTo(from);
   setConvertedAmount(amount);
   setAmount(convertedAmount);
  }
  return (
    <div className="w-full">
      <div className='w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30'>
       <form onSubmit={e=>{
         e.preventDefault();
         convert();
       }}>
        <div className='w-full mb-1'>
          <InputBox
             label="from"
             amount={amount}
             currencyOptions={options}
            onCurrencyChange={(currency)=>setFrom(currency)}
            onAmountChange={(amount)=>setAmount(amount)}
            selectedCurrency={from}
          />

        </div>
     <div>
      <button onClick={swap}>
        Swap
      </button>
     </div>
     <div>
      <InputBox
        label="to"
        amount={convertedAmount}
        currencyOptions={options}
        onCurrencyChange={(currency)=>setTo(currency)}
        onAmountChange={(amount)=>setConvertedAmount(amount)}
        selectedCurrency={to}
      />
     </div>
       </form>
      </div>
    </div>
  )
}

export default App
