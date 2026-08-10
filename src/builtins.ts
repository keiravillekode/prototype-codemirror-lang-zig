// Zig's builtin functions, from the `list` table in `lib/std/zig/BuiltinFn.zig`
// at Zig 0.16.0 — the same version the grammar's tokens follow. Zig spells a
// builtin that returns a type in TitleCase and every other one in camelCase, so
// the leading character is enough to pick the completion icon.
export const BUILTINS = [
  "@abs", "@addrSpaceCast", "@addWithOverflow", "@alignCast", "@alignOf",
  "@as", "@atomicLoad", "@atomicRmw", "@atomicStore", "@bitCast",
  "@bitOffsetOf", "@bitReverse", "@bitSizeOf", "@branchHint",
  "@breakpoint", "@byteSwap", "@call", "@cDefine", "@ceil", "@cImport",
  "@cInclude", "@clz", "@cmpxchgStrong", "@cmpxchgWeak", "@compileError",
  "@compileLog", "@constCast", "@cos", "@ctz", "@cUndef", "@cVaArg",
  "@cVaCopy", "@cVaEnd", "@cVaStart", "@disableInstrumentation",
  "@disableIntrinsics", "@divExact", "@divFloor", "@divTrunc",
  "@embedFile", "@Enum", "@enumFromInt", "@EnumLiteral", "@errorCast",
  "@errorFromInt", "@errorName", "@errorReturnTrace", "@exp", "@exp2",
  "@export", "@extern", "@field", "@fieldParentPtr", "@FieldType",
  "@floatCast", "@floatFromInt", "@floor", "@Fn", "@frame", "@Frame",
  "@frameAddress", "@hasDecl", "@hasField", "@import", "@inComptime",
  "@Int", "@intCast", "@intFromBool", "@intFromEnum", "@intFromError",
  "@intFromFloat", "@intFromPtr", "@log", "@log10", "@log2", "@max",
  "@memcpy", "@memmove", "@memset", "@min", "@mod", "@mulAdd",
  "@mulWithOverflow", "@offsetOf", "@panic", "@Pointer", "@popCount",
  "@prefetch", "@ptrCast", "@ptrFromInt", "@reduce", "@rem",
  "@returnAddress", "@round", "@select", "@setEvalBranchQuota",
  "@setFloatMode", "@setRuntimeSafety", "@shlExact", "@shlWithOverflow",
  "@shrExact", "@shuffle", "@sin", "@sizeOf", "@splat", "@sqrt", "@src",
  "@Struct", "@subWithOverflow", "@tagName", "@tan", "@This", "@trap",
  "@trunc", "@truncate", "@Tuple", "@typeInfo", "@typeName", "@TypeOf",
  "@Union", "@unionInit", "@Vector", "@volatileCast", "@wasmMemoryGrow",
  "@wasmMemorySize", "@workGroupId", "@workGroupSize", "@workItemId",
];
