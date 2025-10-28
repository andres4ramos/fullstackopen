import { useState } from 'react'

function Button({ onClick, text }) {
  return <button onClick={onClick}>{text}</button>
}

function StatisticLine({ text, value, suffix = '' }) {
  return (
    <tr>
      <td>{text}</td>
      <td>
        {value}
        {suffix ? ` ${suffix}` : ''}
      </td>
    </tr>
  )
}

function Statistics({ good, neutral, bad }) {
  const all = good + neutral + bad
  if (all === 0) {
    return <div>No feedback given</div>
  }

  const average = (good * 1 + bad * -1) / all
  const positive = (good / all) * 100

  const avg1 = Math.round(average * 10) / 10
  const pos1 = Math.round(positive * 10) / 10

  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        <StatisticLine text="all" value={all} />
        <StatisticLine text="average" value={avg1} />
        <StatisticLine text="positive" value={pos1} suffix="%" />
      </tbody>
    </table>
  )
}

export default function App() {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>give feedback</h1>
      <Button text="good" onClick={() => setGood(good + 1)} />
      <Button text="neutral" onClick={() => setNeutral(neutral + 1)} />
      <Button text="bad" onClick={() => setBad(bad + 1)} />

      <h2>statistics</h2>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  )
}
