// DTO for creating a transaction (request)
export interface TransactionRequestDTO {
  senderAccountNumber: string;
  receiverAccountNumber: string;
  amount: number;
}

// DTO for a transaction (response)
export interface TransactionDTO {
  id: number;
  senderAccountNumber: string;
  receiverAccountNumber: string;
  amount: number;
  timestamp: string; // ISO string (LocalDateTime)
}
