"use client"

import { useState } from "react"
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi"
import { contractABI, contractAddress } from "@/lib/contract"

export const useMultiPollContract = () => {
  const { address } = useAccount()

  const read = (fn: string) =>
    useReadContract({
      address: contractAddress,
      abi: contractABI,
      functionName: fn,
    })

  const q1 = read("getQ1")
  const q2 = read("getQ2")
  const q3 = read("getQ3")
  const q4 = read("getQ4")

  const { writeContractAsync, data: hash, error, isPending } = useWriteContract()
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({ hash })

  const vote = async (fn: string, option: number) => {
    await writeContractAsync({
      address: contractAddress,
      abi: contractABI,
      functionName: fn,
      args: [BigInt(option)],
    })
  }

  return {
    polls: { q1, q2, q3, q4 },
    voteQ1: (o: number) => vote("voteQ1", o),
    voteQ2: (o: number) => vote("voteQ2", o),
    voteQ3: (o: number) => vote("voteQ3", o),
    voteQ4: (o: number) => vote("voteQ4", o),
    state: { hash, error, isPending, isConfirming, isConfirmed }
  }
}
