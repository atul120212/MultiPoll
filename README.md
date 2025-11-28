# MultiPoll – On-Chain Polling dApp (Flare / Coston2)

### Contract Address

`0xDf089E53Eb3Cee3bc82A12a5D461a9595E292D73`

Explorer:  
https://coston2-explorer.flare.network/address/0xDf089E53Eb3Cee3bc82A12a5D461a9595E292D73

---

## 📌 Features

- 4 On-chain polls
- Each poll has:
  - A question
  - 4 options
  - Vote counts stored on-chain
- Functions to read poll data (`getQ1`, `getQ2`, `getQ3`, `getQ4`)
- Voting functions (`voteQ1`, `voteQ2`, `voteQ3`, `voteQ4`)
- Frontend using **Wagmi + Viem + Next.js**

---

## 📁 Files

### **lib/contract.ts**

Contains:

- Contract ABI
- Contract address

### **hooks/useContract.ts**

Custom hook wrapping:

- Read poll data
- Submit votes

### **components/sample.tsx**

A minimal UI showing:

- All polls
- Options
- Buttons to vote
- Live vote count

---

## 🚀 Running the Frontend

```sh
npm install
npm run dev
```
