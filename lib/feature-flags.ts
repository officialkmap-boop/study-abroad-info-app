export function isConsultancyDirectoryEnabled() {
  return process.env.NEXT_PUBLIC_ENABLE_CONSULTANCY_DIRECTORY === "true";
}

export function isInternalOpsEnabled() {
  return process.env.ENABLE_INTERNAL_OPS === "true";
}
