import React, { use } from "react";

export default function Food() {
  const [food, setFood] = useState([]);

  useEffect(() => {}, []);
  return (
    <div>
      Food
      <h1 className="text-2xl font-bold  ">Food</h1>
      <div></div>
    </div>
  );
}
