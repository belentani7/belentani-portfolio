import test from "node:test";
import assert from "node:assert/strict";
import { evaluate } from "../lib/evaluation.mjs";
test("balanced confusion matrix",()=>assert.deepEqual(evaluate([{expected:true,predicted:true},{expected:false,predicted:true},{expected:true,predicted:false},{expected:false,predicted:false}]),{tp:1,fp:1,tn:1,fn:1,accuracy:.5,precision:.5,recall:.5,f1:.5}));
test("undefined denominators are null",()=>assert.deepEqual(evaluate([]),{tp:0,fp:0,tn:0,fn:0,accuracy:null,precision:null,recall:null,f1:null}));
test("perfect and all missed",()=>{assert.equal(evaluate([{expected:true,predicted:true}]).f1,1);assert.equal(evaluate([{expected:true,predicted:false}]).f1,0);});
test("reject malformed labels",()=>assert.throws(()=>evaluate([{expected:1,predicted:true}]),TypeError));
