import React, {useId} from "react";
const InputBox = ({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions=[],
    selectedCurrency="usd",
    amountDisabled=false,
    currencyDisabled=false,
    className="",
}) => {
    const id=useId();
  return (
   <div className={`bg-white p-3 text-sm flex ${className}`}>
    <div className="w-1-2">
        <label htmlFor={id} className="text-black/40 mb-2 inline-block">
          {label}
        </label>
    <input 
      type="number"
      id={id}
      value={amount}
      onChange={(e)=>onAmountChange&&onAmountChange(Number(e.target.value))}
      disabled={amountDisabled}
      className="border border-black/10 rounded p-2 w-full"
    />
    </div>
    <div className="w-1/2 flex flex-wrap justify-end text-right">
    <p className="text-black/40 mb-2 inline-block">Currency Type</p>
    <select
      value={selectedCurrency}
      onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
      disabled={currencyDisabled}
      className="border border-black/10 rounded p-2 w-full"
    >
      {currencyOptions.map((currency) => (
        <option key={currency} value={currency}>
          {currency}
        </option>
      ))}
    </select>

    </div>
</div>   

);
};

export default InputBox;
 
