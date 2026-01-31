import { useNavigate } from "react-router-dom";

function Payment() {

  const navigate = useNavigate();


  function pay() {

    alert("Payment Successful");

    navigate("/calendar");
  }


  return (
    <div className="form">

      <h2>Payment</h2>

      <input placeholder="Card Number" />
      <input placeholder="CVV" />

      <button onClick={pay}>Pay</button>

    </div>
  );
}

export default Payment;
