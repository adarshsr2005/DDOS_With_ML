const axios = require('axios');
require('dotenv').config();

const ML_URL = process.env.ML_API_URL;

async function predict(features) {
  const payload = {
    flow_duration:              features.flowDuration,
    total_fwd_packets:          features.totalFwdPackets,
    total_backward_packets:     features.totalBackwardPackets,
    total_length_fwd_packets:   features.totalLengthFwdPackets,
    fwd_packet_length_mean:     features.fwdPacketLengthMean,
    flow_bytes_per_sec:         features.flowBytesPerSec,
    flow_packets_per_sec:       features.flowPacketsPerSec,
    flow_iat_mean:              features.flowIatMean,
    syn_flag_count:             features.synFlagCount,
    rst_flag_count:             features.rstFlagCount,
    ack_flag_count:             features.ackFlagCount,
    average_packet_size:        features.averagePacketSize,
    avg_fwd_segment_size:       features.avgFwdSegmentSize,
  };

  const response = await axios.post(ML_URL, payload);
  return response.data;   // { label, confidence, is_attack, timestamp }
}

module.exports = { predict };