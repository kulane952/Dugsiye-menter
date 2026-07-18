import dns from "dns/promises";

try {
  const result = await dns.resolveSrv("_mongodb._tcp.tasks.2rvelgs.mongodb.net");
  console.log(result);
} catch (error) {
  console.log(error);
}