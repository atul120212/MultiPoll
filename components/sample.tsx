"use client"

import { useMultiPollContract } from "@/hooks/useContract"

const SampleIntegration = () => {
  const { polls, voteQ1, voteQ2, voteQ3, voteQ4, state } = useMultiPollContract()

  const renderPoll = (title: string, poll: any, voteFn: any) => {
    const q = poll.data
    if (!q) return null

    const question = q[0]
    const options = q[1]
    const votes = q[2]

    return (
      <div className="p-4 border rounded-lg mb-6">
        <h2 className="text-xl font-bold mb-2">{title}</h2>
        <p className="font-medium mb-4">{question}</p>

        {options.map((opt: string, i: number) => (
          <button
            key={i}
            onClick={() => voteFn(i)}
            className="w-full text-left p-3 border rounded-lg mb-2 hover:bg-primary/10"
          >
            <div className="flex justify-between">
              <span>{opt}</span>
              <span>{votes[i].toString()}</span>
            </div>
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">MultiPoll Demo</h1>

      {renderPoll("Poll 1", polls.q1, voteQ1)}
      {renderPoll("Poll 2", polls.q2, voteQ2)}
      {renderPoll("Poll 3", polls.q3, voteQ3)}
      {renderPoll("Poll 4", polls.q4, voteQ4)}

      {state.isPending && <p className="text-yellow-500">Transaction Pending...</p>}
      {state.isConfirming && <p className="text-blue-500">Confirming...</p>}
      {state.isConfirmed && <p className="text-green-500">Vote Confirmed!</p>}
    </div>
  )
}

export default SampleIntegration
