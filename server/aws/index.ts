// AWS Services Export
export { s3Service } from "./s3";
export { rdsService } from "./rds";
export { lambdaService } from "./lambda";
export { cloudFrontService } from "./cloudfront";
export { awsStorage } from "./aws-storage";

// Environment configuration helper
export const getAWSConfig = () => {
  const config = {
    region: process.env.AWS_REGION || "us-east-1",
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    s3BucketName: process.env.S3_BUCKET_NAME || "learnhub-content",
    cloudFrontDistributionId: process.env.CLOUDFRONT_DISTRIBUTION_ID,
    cloudFrontDomain: process.env.CLOUDFRONT_DOMAIN || "cdn.learnhub.com",
    databaseUrl: process.env.DATABASE_URL,
    lambdaFunctions: {
      recommendations: process.env.RECOMMENDATION_LAMBDA_FUNCTION || "learnhub-recommendations",
      analytics: process.env.ANALYTICS_LAMBDA_FUNCTION || "learnhub-analytics",
      skillAnalysis: process.env.SKILL_ANALYSIS_LAMBDA_FUNCTION || "learnhub-skill-analysis"
    }
  };

  // Validate required configuration
  const missing = [];
  if (!config.accessKeyId) missing.push("AWS_ACCESS_KEY_ID");
  if (!config.secretAccessKey) missing.push("AWS_SECRET_ACCESS_KEY");
  if (!config.databaseUrl) missing.push("DATABASE_URL");

  if (missing.length > 0) {
    console.warn(`Missing AWS configuration: ${missing.join(", ")}`);
    console.warn("Some AWS services may not function properly");
  }

  return config;
};

// Initialize AWS services
export const initializeAWSServices = () => {
  const config = getAWSConfig();
  
  console.log("🚀 Initializing AWS services...");
  console.log(`📍 Region: ${config.region}`);
  console.log(`🪣 S3 Bucket: ${config.s3BucketName}`);
  console.log(`🌐 CloudFront Domain: ${config.cloudFrontDomain}`);
  console.log(`⚡ Lambda Functions: ${Object.values(config.lambdaFunctions).join(", ")}`);
  
  return config;
};