const express = require("express");
const { loadContractInfo } = require("../services/blockchain");

const router = express.Router();

/**
 * GET /api/contract/config
 * Trả về địa chỉ hợp đồng + ABI để frontend tự khởi tạo `ethers.Contract`
 * và ký giao dịch trực tiếp bằng ví người dùng (MetaMask) — không qua backend.
 * Đây là dữ liệu công khai (địa chỉ hợp đồng vốn đã public trên blockchain),
 * an toàn khi expose qua API không cần xác thực.
 *
 * LƯU Ý BẢO MẬT: KHÔNG trả về process.env.RPC_URL vì URL này chứa API key
 * (Alchemy/Infura...). Chỉ trả về một RPC công khai (PUBLIC_RPC_URL) không
 * chứa khóa, để frontend dùng đọc dữ liệu on-chain.
 */
router.get("/config", (req, res) => {
  try {
    const { address, abi } = loadContractInfo();
    res.json({
      address,
      abi,
      rpcUrl:
        process.env.PUBLIC_RPC_URL ||
        "https://ethereum-sepolia-rpc.publicnode.com",
      chainIdHex: process.env.CHAIN_ID_HEX || "0xaa36a7", // 11155111 — Sepolia
      chainName: process.env.CHAIN_NAME || "Sepolia",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;