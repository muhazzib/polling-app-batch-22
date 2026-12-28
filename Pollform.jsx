import "./CreatePoll.css";
import { useState } from "react";

const PollForm = ({ onSubmit }) => {
  const [options, setOptions] = useState([]);
  const [pollTitle, setPollTitle] = useState("");

  const addOption = () => {
    setOptions([...options, { value: "", id: Math.random() }]);
  };

  const changeOption = (value, id) => {
    setOptions(options.map((o) => (o.id === id ? { ...o, value } : o)));
  };

  const removeOption = (id) => {
    setOptions(options.filter((o) => o.id !== id));
  };

  const handleSubmit = async () => {
    try {
      await onSubmit(pollTitle, options);
      setOptions([]);
      setPollTitle("");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Poll Title"
        value={pollTitle}
        onChange={(e) => setPollTitle(e.target.value)}
      />

      <div className="polling-options-container">
        <button onClick={addOption}>Add Options</button>

        <div className="polling-options">
          {options.map((option) => (
            <div className="polling-options-field" key={option.id}>
              <input
                type="text"
                value={option.value}
                onChange={(e) => changeOption(e.target.value, option.id)}
              />
              <button onClick={() => removeOption(option.id)}>Remove</button>
            </div>
          ))}
        </div>
      </div>

      <button disabled={options.length < 2} onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};

export default PollForm;
