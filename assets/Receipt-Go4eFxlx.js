import{a as e,n as t,t as n}from"./jsx-runtime-Wy9s6hX0.js";import{T as r,c as i,d as a,k as o,o as s,s as c,t as l}from"./build-D8x368X_.js";import{O as u,x as d}from"./chart-C2vQxHBY.js";import{c as f}from"./engine-DhtHDpuG.js";import{t as p}from"./derived-cNAFYosR.js";import{n as m}from"./profiles-CF1Ie-oS.js";import{t as h}from"./preload-helper-JmMv3Jpj.js";import{B as g,C as _,S as v,T as y,V as b,_ as x,l as S,v as C,x as w,y as T}from"./index-DxDB7JbL.js";import"./knitout-DNVTsW-n.js";import{a as E,d as D,i as O,l as k,n as A,o as j,r as M,s as N,t as P,u as F}from"./receipt-DvqrJJVn.js";import{t as I}from"./fittingFrame-BGpJ-fxG.js";import{t as L}from"./download-2lnmOx2S.js";var R=e(t(),1);Function(`console`,`module`,`"use strict";
//parseKnitout will parse knitout, catch syntax errors, and dispatch to calls on 'machine', an abstract knitting machine:
function parseKnitout(codeText, machine, useKnitoutAsSource=false) {
	var errors = [];
	var warnings = [];

	var carrierNames = [];

	var inCommentHeader = true;
	var end = false;

	if (codeText.indexOf("\\r\\n") !== -1) {
		console.log("Found a DOS/Windows-style CRLF line ending. These aren't allowed by the knitout specification; but this parser will ignore them.");
	}

	codeText.split(/\\r?\\n/).forEach(function(line, lineNumber) {
		if (end) return;
		//console.log(lineNumber + ": " + line); //DEBUG
		function addError(info) {
			console.log("Parse Error on line " + lineNumber + ": " + info);
			errors.push({lineNumber:lineNumber, text:info});
		}
		function addWarning(info) {
			console.log("Parse Warning on line " + lineNumber + ": " + info);
			warnings.push({lineNumber:lineNumber, text:info});
		}

		//magic first line:
		if (lineNumber == 0) {
			//knitout must begin with ';!knitout-N'.
			var m = line.match(/^;!knitout-(\\d+)$/);
			if (m !== null) {
				if (parseInt(m[1]) != 2) {
					addWarning("Parsed version (" + m.groups(1) + ") is not what was expected.");
				}
			} else {
				addError("Knitout should always start with a ';!knitout-2' line.");
			}
			//nothing more to do with the first line.
			return;
		}

		//comment header lines:
		var m = line.match(/^;;([^:]+): (.*)$/);
		if (m !== null) {
			if (!inCommentHeader) {
				addWarning("Comment-header-like line outside comment header.");
			} else {
				var name = m[1];
				var value = m[2];
				//console.log("Comment header: '" + name + "' is '" + value + "'.");
				if (name === "Carriers") {
					carrierNames = value.split(" ");
					machine.setCarriers(carrierNames);
					//console.log("Carrier names (front-to-back): ", carrierNames);
				}
				//TODO: handle other comment headers.
				return; //nothing left to do with this line.
			}
		} else {
			inCommentHeader = false;
		}

		//split line into op and comment parts:
		var m = line.match(/^([^;]*)(;.*)?$/);
		if (m === null) {
			console.log("Weird, our line regex should have gotten everything.");
			return;
		}
		var tokens = m[1].split(/[ \\t]+/);
		var comment = m[2];

		//handle !source: directive in comment
		if (comment && comment.startsWith(';!source:')) {
			if ('source' in machine) {
				machine.source(comment.substr(9));
			}
		} else if (useKnitoutAsSource){
			machine.source(lineNumber);
		}

		//trim leading/trailing whitespace from operation token list:
		if (tokens.length !== 0 && tokens[0] === "") tokens.shift();
		if (tokens.length !== 0 && tokens[tokens.length-1] === "") tokens.pop();

		if (tokens.length === 0) {
			//empty operation: nothing to do
			return;
		}

		var op = tokens.shift();

		function parseCarrierSet(tokens) {
			//check that tokens are in carrierNames and aren't repeated:
			var usedAlready = {};
			tokens.forEach(function(name){
				if (carrierNames.indexOf(name) == -1) {
					throw "Carrier name does not appear in Carriers header.";
				}
				if (name in usedAlready) {
					throw "Carrier name appears twice in carrier set.";
				}
				usedAlready[name] = true;
			});
			return tokens.slice();
		}
		function parseStitchValue(token) {
			if (!/^[-+]?(\\.\\d+|\\d+.\\d*|\\d+)$/.test(token)) {
				throw "Stitch value [" + token + "] must be a simple floating point value.";
			}
			return parseFloat(token);
		}
		function parseRackingValue(token) {
			if (!/^[-+]?(\\.\\d+|\\d+.\\d*|\\d+)$/.test(token)) {
				throw "Racking value [" + token + "] must be a simple floating point value.";
			}
			return parseFloat(token);
		}
		function parseDirection(token) {
			if (!(token === '-' || token === '+')) {
				throw "Direction [" + token + "] must be '+' or '-'.";
			}
			return token;
		}
		function parseNeedle(token) {
			if (!/^([fb]s?)([-+]?\\d+)$/.test(token)) throw "Needle [" + token + "] must be f,b,fs, or bs followed by an integer.";
			return token;
		}


		//dispatch all basic knitout functions to the machine, catch anything thrown and add to errors:
		try {
			//all the in/out/hook ops take a carrierset as an argument:
			if (["in", "out", "inhook", "releasehook", "outhook"].indexOf(op) !== -1) {
				var cs = parseCarrierSet(tokens);
				machine[op](cs);
			} else if (op === "stitch") {
				if (tokens.length !== 2) throw "stitch takes exactly two arguments";
				var l = parseStitchValue(tokens[0]);
				var t = parseStitchValue(tokens[1]);
				machine.stitch(l, t);
			} else if (op === "rack") {
				if (tokens.length !== 1) throw "rack takes exactly one argument";
				var r = parseRackingValue(tokens[0]);
				machine.rack(r);
			} else if (op === "knit" || op === "drop") {
				if (op === "drop") {
					if (tokens.length !== 1) throw "drop takes exactly one argument";
					//interpret drop as "knit + N":
					tokens.unshift("+");
				}
				if (tokens.length < 2) throw "knit requires at least two arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);
				machine.knit(d, n, cs);
			} else if (op === "tuck" || op === "amiss") {
				if (op === "amiss") {
					if (tokens.length !== 1) throw "amiss takes exactly one argument";
					tokens.unshift("+");
				}
				if (tokens.length < 2) throw "tuck requires at least two arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);
				machine.tuck(d, n, cs);
			} else if (op === "split" || op === "xfer") {
				if (op === "xfer") {
					if (tokens.length !== 2) throw "xfer takes exactly two arguments";
					tokens.unshift("+");
				}
				if (tokens.length < 3) throw "split requires at least three arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var n2 = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);
				machine.split(d, n, n2, cs);
			} else if (op === "miss") {
				if (tokens.length < 2) throw "miss requires at least two arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);
				machine.miss(d, n, cs);
			} else if (op === "pause") {
				if (tokens.length !== 0) throw "pause takes no arguments";
				machine.pause();
			} else if (op === "x-end") {
				end = true;
			} else if (op === "x-yarn-in") {
				//yarn carrier stack appears just before a given location
				if (tokens.length < 3) throw "x-yarn-in requires at least three arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);

				machine.yarnInEdge(d, n, cs);
			} else if (op === "x-yarn-out") {
				//yarn carrier stack vanishes just after a given location
				if (tokens.length < 3) throw "x-yarn-out requires at least three arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);

				machine.yarnOutEdge(d, n, cs);
			} else if (op === "x-loop-in") {
				//yarn loop appears at a given location, as if made by given carriers (but not connected)
				if (tokens.length < 3) throw "x-loop-in requires at least three arguments";
				var d = parseDirection(tokens.shift());
				var n = parseNeedle(tokens.shift());
				var cs = parseCarrierSet(tokens);

				machine.loopInEdge(d, n, cs);
			} else if (op === "x-loop-out") {
				//yarn loop vanishes at a given location
				if (tokens.length !== 1) throw "x-loop-out requires one argument";
				var n = parseNeedle(tokens.shift());

				machine.loopOutEdge(n);
			} else if (op.startsWith("x-")) {
				if (op in machine) {
					machine[op](...tokens);
				} else {
					addWarning("Unrecognized extension operation '" + op + "'.");
				}
			} else {
				addError("Unrecognized operation.");
			}
		} catch (e) {
			if (typeof(e) === "string") {
				addError(e);
			} else {
				addError("[error that wasn't a string]");
				throw e;
				//console.log(e); //DEBUG
			}
		}

	});
}

if (typeof(module) !== "undefined") {
	module.exports.parseKnitout = parseKnitout;
}

"use strict";

//--------------------------------------

function Columns() {
	this.minIndex = Infinity;
	this.maxIndex = -Infinity;
	this.storage = [];
}

Columns.prototype.getColumn = function Columns_getColumn(i,create) {
	if (typeof(create) === 'undefined') {
		create = true;
	}
	if (!create && (i < this.minIndex || i > this.maxIndex)) {
		return false;
	}

	if (this.maxIndex < this.minIndex) {
		this.minIndex = this.maxIndex = i;
		this.storage = [[]];
	}
	while (i < this.minIndex) {
		this.minIndex -= 1;
		this.storage.unshift([]);
	}
	while (i > this.maxIndex) {
		this.maxIndex += 1;
		this.storage.push([]);
	}
	return this.storage[i - this.minIndex];
};

//--------------------------------------

const NEEDLE_REGEX = /^([fb]s?)([-+]?\\d+)$/;

function previousNeedle(n) {
	let m = n.match(NEEDLE_REGEX);
	console.assert(m, "previousNeedle must be passed needle; got '" + n + "' instead.");
	return m[1] + (parseInt(m[2])-1).toString();
}

function nextNeedle(n) {
	let m = n.match(NEEDLE_REGEX);
	console.assert(m, "nextNeedle must be passed needle; got '" + n + "' instead.");
	return m[1] + (parseInt(m[2])+1).toString();
}


function needleIndex(n) {
	let m = n.match(NEEDLE_REGEX);
	console.assert(m, "needleIndex must be passed needle; got '" + n + "' instead.");
	return 2*parseInt(m[2]);
}

function needleBed(n) {
	let m = n.match(NEEDLE_REGEX);
	console.assert(m, "needleBed must be passed needle; got '" + n + "' instead.");
	return m[1];
}

//the index of the yarn column before needle n if making a stitch in direction d:
function yarnBeforeIndex(d, n) {
	if (d === '+') {
		return needleIndex(n) - 1;
	} else if (d === '-') {
		return needleIndex(n) + 1;
	} else {
		console.assert(d === '+' || d === '-', "Direction must be + or -.");
	}
}

//the index of the yarn just after needle n if making a stitch in direction d:
function yarnAfterIndex(d, n) {
	if (d === '+') {
		return needleIndex(n) + 1;
	} else if (d === '-') {
		return needleIndex(n) - 1;
	} else {
		console.assert(d === '+' || d === '-', "Direction must be + or -.");
	}
}


//--------------------------------------

function YarnCell() {
	this.y = 0;
	//port layout in cell:
	//       ^-      ^+
	//  +----|-----|----+
	//  |               |
	//- - x-   X- X+    x+ - +
	//  |               |
	//  +----|-----|----+
	//       v-      v+
	//
	// ('o' ports are in the same place as 'x' ports)
	// ('o' ports point toward us, 'x' point in)
	this.ports = {
		'^-':[], '^+':[],
		'-':[], 'x-':[], 'X-':[], 'X+':[], 'x+':[], '+':[],
		'o-':[], 'O-':[], 'O+':[], 'o+':[],
		'v-':[], 'v+':[]
	};
	this.segs = []; //like: {cn:'A', from:'^-', to:'x+'}
	this.dir = '';
}

YarnCell.prototype.addSeg = function YarnCell_addSeg(yarn, from, to) {
	console.assert((from == '') || from in this.ports, "Wanted be valid from port, got '" + from + "'.");
	console.assert((to == '') || to in this.ports, "Wanted be valid to port, got '" + to + "'.");
	this.segs.push({cn:yarn, from:from, to:to});
	if (from !== '') this.addOut_(from, yarn);
	if (to !== '') this.addOut_(to, yarn);
};

YarnCell.prototype.addOut_ = function YarnCell_addOut(dir, yarn) {
	console.assert(dir in this.ports, "Wanted be valid direction, got '" + dir + "'.");
	this.ports[dir].push(yarn);
};

YarnCell.prototype.canAbsorb = function YarnCell_canAbsorb(below) {
	//NOTE: doesn't take into account yarn starts! (Though I'm not 100% sure there is a way for this to go wrong.)
	//NOTE: doesn't take into account yarns crossing themselves! (Again, not sure this ever happens.)

	//Don't collapse if any side ports overlap:
	if (['-','+','x-','X-','X+','x+','o-','O-','O+','o+'].some(function(pn){
		return below.ports[pn].length && this.ports[pn].length;
	}, this)) {
		//console.log("  NO: overlap"); //DEBUG
		return false;
	}

	return true;
};

YarnCell.prototype.absorb = function YarnCell_absorb(below) {

	/*
	//DEBUG:
	console.log("Absorb:");
	//console.log(JSON.stringify(this.segs));
	//console.log(JSON.stringify(below.segs));
	console.log(
		"^" + JSON.stringify(this.ports['^-'])
		+ JSON.stringify(this.ports['^+'])
		+ " v"
		+ JSON.stringify(this.ports['v-'])
		+ JSON.stringify(this.ports['v+'])
		);
	console.log(
		"^" + JSON.stringify(below.ports['^-'])
		+ JSON.stringify(below.ports['^+'])
		+ " v"
		+ JSON.stringify(below.ports['v-'])
		+ JSON.stringify(below.ports['v+'])
		);
	*/


	let connect = { '-':{}, '+':{} };

	let segs = [];

	below.segs.forEach(function(seg){
		console.assert(['^-','^+'].indexOf(seg.from) === -1, "always top to");
		if (seg.to === '^-') {
			console.assert(!(seg.cn in connect['-']), "no dulicate exist please");
			connect['-'][seg.cn] = seg.from;
		} else if (seg.to === '^+') {
			console.assert(!(seg.cn in connect['+']), "no dulicate exist please");
			connect['+'][seg.cn] = seg.from;
		} else {
			segs.push(seg);
		}
	}, this);

	this.segs.forEach(function(seg){
		console.assert(['v-','v+'].indexOf(seg.to) === -1, "always bottom from");
		if (seg.from === 'v-') {
			console.assert(seg.cn in connect['-'], "must connect");
			seg.from = connect['-'][seg.cn];
			delete connect['-'][seg.cn];
		} else if (seg.from === 'v+') {
			console.assert(seg.cn in connect['+'], "must connect");
			seg.from = connect['+'][seg.cn];
			delete connect['+'][seg.cn];
		}
		segs.push(seg);
	}, this);

	for (let cn in connect['-']) {
		console.assert(false, "Segment '" + cn + "' is dangling on - side");
	}
	for (let cn in connect['+']) {
		console.assert(false, "Segment '" + cn + "' is dangling on + side");
	}

	//record port orders for later use:
	let orders = {'v-':[], 'v+':[]};
	for (let pn in this.ports) {
		if (pn === 'v-' || pn === 'v+') continue;
		orders[pn] = this.ports[pn].slice();
	}
	for (let pn in below.ports) {
		if (pn === '^-' || pn === '^+') continue;
		if (below.ports[pn].length === 0) continue;
		console.assert(orders[pn].length === 0, "no overlap");
		orders[pn] = below.ports[pn].slice();
	}

	//rebuild from segs:
	for (let pn in this.ports) {
		this.ports[pn].splice(0, this.ports[pn].length);
		console.assert(this.ports[pn].length === 0, "did clear");
	}

	this.segs.splice(0, this.segs.length);
	console.assert(this.segs.length === 0, "did clear");

	segs.forEach(function(seg){
		this.addSeg(seg.cn, seg.from, seg.to);
	}, this);

	//apply port orders:
	for (let pn in orders) {
		console.assert(this.ports[pn].length == orders[pn].length, "same count");
		this.ports[pn].forEach(function(cn){
			console.assert(orders[pn].indexOf(cn) !== -1, "same yarns");
		}, this);
		this.ports[pn] = orders[pn];
	}

	/*
	//DEBUG
	//console.log(" --> " + JSON.stringify(this.segs));
	console.log(" ---> " +
		"^" + JSON.stringify(this.ports['^-'])
		+ JSON.stringify(this.ports['^+'])
		+ " v"
		+ JSON.stringify(this.ports['v-'])
		+ JSON.stringify(this.ports['v+'])
		);
	*/

};

YarnCell.prototype.desc = function YarnCell_desc() {
	let bits = 0;
	bits |= (this.ports['-'].length ? 1 : 0);
	bits |= (this.ports['+'].length ? 2 : 0);
	bits |= (this.ports['v'].length ? 4 : 0);
	bits |= (this.ports['^'].length ? 8 : 0);
	const chars = [
		' ', '╴', '╶', '─',
		'╷', '╮', '╭', '┬',
		'╵', '╯', '╰', '┴',
		'│', '┤', '├', '┼'
	];
	return chars[bits];
};

function LoopCell(type) {
	this.type = type;
	this.y = 0;
	this.dir = '';
	this.ports = { '-':[], '+':[], 'v':[], '^':[], 'x':[], 'o':[] };
}

LoopCell.prototype.addOut = function LoopCell_addOut(dir, yarn) {
	console.assert(dir in this.ports, "Wanted be valid direction, got '" + dir + "'.");
	this.ports[dir].push(yarn);
};


LoopCell.prototype.canAbsorb = function LoopCell_canAbsorb(below) {
	return false;
};

LoopCell.prototype.desc = function LoopCell_desc() {
	const map = {
		m:'┄',
		t:'∧',
		k:'∩',
		x:'╻',
		X:'╹',
		s:'┰',
		S:'┸'
	};
	if (this.type in map) {
		return map[this.type];
	} else {
		return this.type;
	}
};

//--------------------------------------

function CellMachine() {
	this.carriers = []; //carriers, front-to-back. Each is {name:"A", after:{n:, d:}, index:}
	this.beds = {
		b:new Columns(),
		bs:new Columns(),
		fs:new Columns(),
		f:new Columns()
	};
	this.crosses = []; //<-- yarn crossings between beds
	this.topRow = 0;
	this.styles = {}; //<-- space-separated carrier sets => {color: , ...} objects; set with x-vis-color command

	this.racking = 0.0; //<-- racking, N or N + 0.25

	this.defaultStyles = {};
	this.currentSource = ""; //<-- current source line from ;!source: comments; will be passed 
};

//Helpers:

CellMachine.prototype.getCarrier = function CellMachine_getCarrier(cn) {
	let idx = -1;
	this.carriers.forEach(function(c,ci){
		if(c.name === cn){
			idx = ci;
		}
	}, this);
	console.assert(idx >= 0, "Carrier exists");
	return this.carriers[idx];
};

CellMachine.prototype.dump = function CellMachine_dump() {
	//dump to ascii grid.
	let minIndex = Infinity;
	let maxIndex = -Infinity;
	for (let bn in this.beds) {
		minIndex = Math.min(minIndex, this.beds[bn].minIndex);
		maxIndex = Math.max(maxIndex, this.beds[bn].maxIndex);
	}
	if (minIndex > maxIndex) return;
	console.log("Raster is [" + minIndex + "," + maxIndex + "]x[" + 0 + "," + this.topRow + "]:");
	
	let outRows = [];

	let rasterWidth = maxIndex+1-minIndex;
	['f','b'].forEach(function(bn) {
		let outIndex = 0;
		function outRow(row) {
			if (outIndex >= outRows.length) {
				outRows.push("");
			}
			if (outRows[outIndex] != "") outRows[outIndex] += " | ";
			outRows[outIndex] += row;
			outIndex += 1;
		}

		let raster = new Array(rasterWidth * (this.topRow+1));
		for (let i = minIndex; i <= maxIndex; ++i) {
			this.beds[bn].getColumn(i).forEach(function(c){
				let y = c.y;
				let x = i - minIndex;
				console.assert(typeof(raster[y * rasterWidth + x]) === 'undefined', "no stacks");
				raster[y * rasterWidth + x] = c.desc();
			});
		}

		let maxY = Math.min(2000, this.topRow); //DEBUG -- should be this.topRow
		for (let y = maxY; y >= 0; --y) {
			let row = "";
			for (let x = 0; x < rasterWidth; ++x) {
				if (typeof(raster[y * rasterWidth + x]) !== 'undefined') {
					row += raster[y * rasterWidth + x];
				} else {
					row += ' ';
				}
			}
			outRow(row);
		}
	}, this);

	console.log(outRows.join("\\n"));

};

CellMachine.prototype.addCells = function CellMachine_addCells(b, list, cross) {
	console.assert(b in this.beds, "Wanted valid bed, got '" + b + "'.");

	let y = this.topRow;

	if (typeof(cross) !== 'undefined') {
		let bi, fi;
        
		let bp = '';
		let fp = '';
		if (cross.b[0] === 'b' && cross.b2[0] === 'f') {
			bi = cross.i; fi = cross.i2;
			if ('port' in cross) bp = cross.port;
			if ('port2' in cross) fp = cross.port2;
		} else { console.assert(cross.b[0] === 'f' && cross.b2[0] === 'b', "must cross f <-> b");
			fi = cross.i; bi = cross.i2;
			if ('port' in cross) fp = cross.port;
			if ('port2' in cross) bp = cross.port2;
		}
		const px = {
			'':0.5,
			'o-':0.00, 'x-':0.00,
			'O-':0.25, 'X-':0.25,
			'O+':0.50, 'X+':0.50,
			'o+':0.75, 'x+':0.75
		};
		console.assert(bp in px && fp in px, "port names should exist");
        let bx = bi + px[bp];
		let fx = fi + px[fp];
		cross.bx = bx;
		cross.fx = fx;
		this.crosses.some(function(cross2){
			if (cross2.y < y) return true; //early out when reach earlier portion of list
			let bx2 = cross2.bx;
			let fx2 = cross2.fx;

			if (fx < fx2 && bx < bx2) return;
			if (fx > fx2 && bx > bx2) return;

			y = cross2.y + 1;
		});
	}

	list.forEach(function(icell){
		let bedName = ('bed' in icell ? icell.bed : b);
		{ //check column containing cell:
			let bed = this.beds[bedName];
			let column = bed.getColumn(icell.i);
			if (column.length) {
				let back = column[column.length-1];
				if (back.y >= y) {
					y = back.y;
					if (!icell.cell.canAbsorb(back)) {
						y = back.y + 1;
					}
				}
			}
		}
		{ //check sliders/hook of column containing cell:
			let bedName2 = (bedName.length == 2 ? bedName[0] : bedName + 's');
			console.assert(bedName2 in this.beds);
			let bed = this.beds[bedName2];
			let column = bed.getColumn(icell.i);
			if (column.length) {
				let back = column[column.length-1];
				if (back.y >= y) {
					y = back.y + 1;
				}
			}

		}
	}, this);

	list.forEach(function(icell){
		let bed = this.beds[('bed' in icell ? icell.bed : b)];
		icell.cell.y = y;
		icell.cell.styles = this.styles;
		let column = bed.getColumn(icell.i);

		function dump() {
			if ('v' in icell.cell.ports) {
				console.log("Adding " + JSON.stringify(icell.cell.ports['v']) + " over " + (column.length ? JSON.stringify(column[column.length-1].ports['^']) : "empty column"));
			} else {
				console.log("Adding "
					+ JSON.stringify(icell.cell.ports['v-'])
					+ " | " + JSON.stringify(icell.cell.ports['v+'])
					+ " over "
					+ (column.length ?
						JSON.stringify(column[column.length-1].ports['^-'])
						+ " | " + JSON.stringify(column[column.length-1].ports['^+'])
						: "empty column"));
			}
			return false;
		}

		//Add empty cells to hold trailing loops/yarns:
		if (icell.i % 2 === 0) {
			let cs = icell.cell.ports['v'];
			//had better be exactly the same stack from below:
			if (cs.length) {
				console.assert((column.length && JSON.stringify(column[column.length-1].ports['^']) === JSON.stringify(cs)) || dump(), "loops out should always be exactly loops in.");
				while (column[column.length-1].y + 1 < y) {
					let empty = new LoopCell('m');
					empty.y = column[column.length-1].y + 1;
					cs.forEach(function (cn) {
						empty.addOut('v', cn);
						empty.addOut('^', cn);
					});
					empty.styles = column[column.length-1].styles;
					column.push(empty);
				}
			} else {
				console.assert(column.length === 0 || column[column.length-1].ports['^'].length === 0 || dump(), "loops out should match loops in.");
			}
		} else {
			let csL = icell.cell.ports['v-'];
			let csR = icell.cell.ports['v+'];
			if (csL.length || csR.length) {
				console.assert((column.length
					&& JSON.stringify(column[column.length-1].ports['^-']) === JSON.stringify(csL)
					&& JSON.stringify(column[column.length-1].ports['^+']) === JSON.stringify(csR) ) || dump(), "yarn out should always be exactly yarn in.");
				//had better be exactly the same stack from below:
				while (column[column.length-1].y + 1 < y) {
					let empty = new YarnCell();
					empty.y = column[column.length-1].y + 1;
					csL.forEach(function (cn) {
						empty.addSeg(cn, 'v-', '^-');
					});
					csR.forEach(function (cn) {
						empty.addSeg(cn, 'v+', '^+');
					});
					empty.styles = column[column.length-1].styles;
					column.push(empty);
				}
			} else {
				console.assert(column.length === 0 || (
					column[column.length-1].ports['^-'].length === 0
					&& column[column.length-1].ports['^+'].length === 0
					) || dump(), "yarns out should always be exactly yarns in.");
			}

		}
		if (column.length) {
			let back = column[column.length-1];
			if (back.y === y) {
				icell.cell.absorb(back);
				column.pop();
			}
		}
		icell.cell.source = this.currentSource;
		column.push(icell.cell);
	}, this);

	this.topRow = y;

	if (typeof(cross) !== 'undefined') {
		cross.y = y;
		cross.styles = this.styles;
		//DEBUG: console.log(cross.b + cross.i + " -> " + cross.b2 + cross.i2 + " @ " + cross.y + " " + JSON.stringify(cross.yarns));
		this.crosses.unshift(cross); //keep list sorted in descending order
	}
};

//helper: order port based on carrier order:
CellMachine.prototype.sortPort = function(port) {
	let me = this;
	port.sort(function(a,b){ return me.getCarrier(a).index - me.getCarrier(b).index; });
	for (let i = 1; i < port.length; ++i) {
		console.assert(this.getCarrier(port[i-1]).index < this.getCarrier(port[i]).index, "port is, indeed, sorted.");
	}
};

//bring carriers to *before* n in direction d:
CellMachine.prototype.bringCarriers = function CellMachine_bringCarriers(d, n, cs) {
	cs.forEach(function(cn){
		console.assert('in' in this.getCarrier(cn), "Can only bring carriers that are in.");
	}, this);

	//New: gather up carriers and move 'em on over, ending with upward yarn on the proper needle and everything.
	if (cs.length === 0) return;

	//goal: move all carriers to the given side of the given (front bed) index:
	let targetIndex;
	let targetSide;
	//ports used in case of crossing:
	let crossFrom = '';
	let crossTo = '';
	if (needleBed(n)[0] === 'f') {
		targetIndex = yarnBeforeIndex(d, n);
		targetSide = d;
	} else { console.assert(needleBed(n)[0] === 'b', "must be on 'f*' or 'b*' bed.");
		//pick the index across from the needle's before at the current racking:
		targetIndex = yarnBeforeIndex(d, 'f' + (needleIndex(n)/2 + Math.floor(this.racking)));
		if (this.racking === Math.floor(this.racking)) {
			crossFrom = 'x' + d;
			crossTo = 'o' + d;
			targetSide = d;
		} else {
			console.assert(Math.floor(this.racking) + 0.25 === this.racking, "Integer or quarter pitch only.");
			//at quarter pitch, the bins line up a bit differently:
			//       +|b0|-      +|b1|-
			// +|f0|-      +|f1|-      +|
			if (d === '+') {
				targetIndex += 2; //(b0,+) would yield the bin left of f0, move to right
				targetSide = '-'; //target left side
				crossFrom = 'X-'; //cross on inside of lanes
				crossTo = 'o+'; //arrive at edge (not that it matters)
			} else {
				//(b0,-) would yield the bin right of f0
				targetSide = '+'; //target right side of bin
				crossFrom = 'X+'; //cross on inside of lanes
				crossTo = 'o-'; //arrive at edge (not that it matters)
			}
		}
	}

	//figure out range of where carriers are parked:
	let minIndex = targetIndex;
	let maxIndex = targetIndex;
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		if (c.after) {
			console.assert(needleBed(c.after.n) === 'f', "Carriers must always be parked on the front.");
			let index = yarnAfterIndex(c.after.d, c.after.n);
			minIndex = Math.min(minIndex, index);
			maxIndex = Math.max(maxIndex, index);
		}
	}, this);

	let cells = [];

	//left-to-right sweep:
	let movingRight = [];
	for (let i = minIndex; i < targetIndex; ++i) {
		let front = this.beds['f'].getColumn(i);

		if (i % 2 === 0) {
			//loop tile
			let up = (front.length ? front[front.length-1].ports['^'] : []);

			let miss = new LoopCell('m');
			miss.dir = '+';
			up.forEach(function(cn){
				miss.addOut('v', cn);
				miss.addOut('^', cn);
			}, this);
			movingRight.forEach(function(cn) {
				miss.addOut('-', cn);
				miss.addOut('+', cn);
			}, this);
			cells.push({i:i, cell:miss});
		} else {
			//yarn tile
			let cell = new YarnCell();
			cell.dir = '+';
			let movingFrom = {};
			movingRight.forEach(function(cn){
				movingFrom[cn] = '-';
			});

			['-','+'].forEach(function(side){
				let up = (front.length ? front[front.length-1].ports['^'+side] : []);
				
				up.forEach(function(cn){
					if (cs.indexOf(cn) === -1) {
						cell.addSeg(cn, 'v'+side, '^'+side);
					} else {
						movingFrom[cn] = 'v'+side;
						console.assert(movingRight.indexOf(cn) === -1, "can't get a yarn twice");
						movingRight.push(cn);
					}
				}, this);
			}, this);

			movingRight.sort(function(a,b){
				return cs.indexOf(a) - cs.indexOf(b);
			});
			for (let i = 1; i < movingRight.length; ++i) {
				console.assert(cs.indexOf(movingRight[i-1]) < cs.indexOf(movingRight[i]), "the plating sort is working.");
			}
			movingRight.forEach(function(cn){
				cell.addSeg(cn, movingFrom[cn], '+');
			}, this);

			this.sortPort(cell.ports['v+']);
			this.sortPort(cell.ports['v-']);

			cells.push({i:i, cell:cell});
		}
	}

	//right-to-left sweep:
	let movingLeft = [];
	for (let i = maxIndex; i > targetIndex; --i) {
		let front = this.beds['f'].getColumn(i);

		if (i % 2 === 0) {
			//loop tile
			let up = (front.length ? front[front.length-1].ports['^'] : []);

			let miss = new LoopCell('m');
			miss.dir = '-';
			up.forEach(function(cn){
				miss.addOut('v', cn);
				miss.addOut('^', cn);
			}, this);
			movingLeft.forEach(function(cn) {
				miss.addOut('+', cn);
				miss.addOut('-', cn);
			}, this);
			cells.push({i:i, cell:miss});
		} else {
			//yarn tile
			let cell = new YarnCell();
			cell.dir = '-';
			let movingFrom = {};
			movingLeft.forEach(function(cn){
				movingFrom[cn] = '+';
			});

			['-','+'].forEach(function(side){
				let up = (front.length ? front[front.length-1].ports['^'+side] : []);
				
				up.forEach(function(cn){
					if (cs.indexOf(cn) === -1) {
						cell.addSeg(cn, 'v'+side, '^'+side);
					} else {
						movingFrom[cn] = 'v'+side;
						console.assert(movingLeft.indexOf(cn) === -1, "can't get a yarn twice");
						movingLeft.push(cn);
					}
				}, this);
			}, this);

			movingLeft.sort(function(a,b){
				return cs.indexOf(a) - cs.indexOf(b);
			});
			for (let i = 1; i < movingLeft.length; ++i) {
				console.assert(cs.indexOf(movingLeft[i-1]) < cs.indexOf(movingLeft[i]), "the plating sort is working.");
			}
			movingLeft.forEach(function(cn){
				cell.addSeg(cn, movingFrom[cn], '-');
			}, this);

			this.sortPort(cell.ports['v+']);
			this.sortPort(cell.ports['v-']);

			cells.push({i:i, cell:cell});
		}
	}

	{ //turn everything upward:
		let turn = new YarnCell();
		let front = this.beds['f'].getColumn(targetIndex);
		let upLeft = (front.length ? front[front.length-1].ports['^-'] : []);
		let upRight = (front.length ? front[front.length-1].ports['^+'] : []);

		let outSide = '^' + targetSide;
		upLeft.forEach(function(cn){
			if (cs.indexOf(cn) !== -1) {
				turn.addSeg(cn, 'v-', outSide);
			} else {
				turn.addSeg(cn, 'v-', '^-');
			}
		}, this);
		upRight.forEach(function(cn){
			if (cs.indexOf(cn) !== -1) {
				turn.addSeg(cn, 'v+', outSide);
			} else {
				turn.addSeg(cn, 'v+', '^+');
			}
		}, this);
		movingLeft.forEach(function(cn){
			turn.addSeg(cn, '+', outSide);
		}, this);
		movingRight.forEach(function(cn){
			turn.addSeg(cn, '-', outSide);
		}, this);

		//start any carriers not already mentioned:
		cs.forEach(function(cn){
			if (turn.ports[outSide].indexOf(cn) === -1) {
				turn.addSeg(cn, '', outSide);
				//add an 'after' field just to be sure:
				let c = this.getCarrier(cn);
				console.assert(!('after' in c), "if not gotten, must not have been used yet");
				c.after = {d:(targetSide === '+' ? '-' : '+'), n:'f' + Math.floor(targetIndex/2)};
			}
		}, this);
		this.sortPort(turn.ports[outSide]);
		cells.push({i:targetIndex, cell:turn});
	}
	/*
	//DEBUG:
	console.log("----");
	cells.forEach(function(cell){
		if ('^-' in cell.cell.ports) {
			console.log(
				"^" + JSON.stringify(cell.cell.ports['^-'])
				+ JSON.stringify(cell.cell.ports['^+'])
				+ " v"
				+ JSON.stringify(cell.cell.ports['v-'])
				+ JSON.stringify(cell.cell.ports['v+'])
				);
		}
	});
	console.log(cells); //DEBUG
	*/

	this.addCells('f', cells);

	//if needed, bridge to back:
	if (needleBed(n) !== 'f') {
		console.assert(needleBed(n) === 'b', "only f/b supported.");

		//make bridge to the back bed:
		let cells = [];
		let toBack = new YarnCell();
		toBack.dir = d;

		let front = this.beds['f'].getColumn(targetIndex);

		//console.log(JSON.stringify(front)); //DEBUG
		let found = 0;
		['-','+'].forEach(function(side){
			let up = (front.length ? front[front.length-1].ports['^'+side] : []);
			//console.log(side + ": " + JSON.stringify(up)); //DEBUG
			up.forEach(function(cn){
				if (cs.indexOf(cn) !== -1) {
					console.assert(targetSide === side, "all yarns should be on correct side");
					++found;
				} else {
					toBack.addSeg(cn, 'v'+side, '^'+side);
				}
			}, this);
		}, this);
		//console.log(cs); //DEBUG
		console.assert(found === cs.length, "got all carriers");

		cs.forEach(function(cn){
			toBack.addSeg(cn, 'v'+targetSide, crossFrom);
		}, this);

		cells.push({bed:'f', i:targetIndex, cell:toBack});

		let fromFront = new YarnCell();
		cs.forEach(function(cn){
			fromFront.addSeg(cn, crossTo, '^'+d); //not targetSide because of quarter pitch racking
		}, this);

		cells.push({bed:'b', i:yarnBeforeIndex(d,n), cell:fromFront});
		const cross = {
			yarns:cs.slice(),
			b:'f', i:targetIndex, port:crossFrom,
			b2:'b', i2:yarnBeforeIndex(d,n), port2:crossTo,
			type:'y'
		};
		this.addCells('f', cells, cross);
	}

	//mark carriers:
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		console.assert('after' in c, "All moved carriers should be after something.");
		delete c.after;
		//mark all carriers as before something, since they just got moved:
		c.before = {d:d, n:n};
	}, this);
	

};

CellMachine.prototype.makeTurnBefore = function CellMachine_makeTurnBefore(d, n, cs, cells) {
	//to be used after bringCarriers -- makes a turn containing all the carriers in cs,
	//stores it into cells.

	//Turn carriers toward the needle:
	if (cs.length) {
		let turn = new YarnCell();
		turn.dir = d;

		let column = this.beds[needleBed(n)].getColumn(yarnBeforeIndex(d,n));
		console.assert(column.length, "carriers must be here already");
		let turned = 0;
		['-','+'].forEach(function(side){
			column[column.length-1].ports['^'+side].forEach(function (cn) {
				if (cs.indexOf(cn) === -1) {
					turn.addSeg(cn, 'v'+side, '^'+side);
				} else {
					console.assert(side === d, "should already be on the right side");
					++turned;
					turn.addSeg(cn, 'v'+side, d);
				}
			}, this);
		}, this);
		console.assert(turned === cs.length, "turned all the yarns");
		cells.push({i:yarnBeforeIndex(d, n), cell:turn});
	}


};


CellMachine.prototype.makeAfter = function CellMachine_makeAfter(d, n, cs, cells, cross) {
	//to be used after building the yarn face

	//turn carriers back up:
	if (cs.length) {
		let turn = new YarnCell();
		turn.dir = d;

		let column = this.beds[needleBed(n)].getColumn(yarnAfterIndex(d,n));
		if (column.length) {
			['-','+'].forEach(function(side){
				column[column.length-1].ports['^'+side].forEach(function (cn) {
					console.assert(cs.indexOf(cn) === -1, "shouldn't run into same yarn");
					turn.addSeg(cn, 'v'+side, '^'+side);
				}, this);
			}, this);
		}

		let outSide = (d === '+' ? '-' : '+');

		cs.forEach(function(cn){
			turn.addSeg(cn, outSide, '^'+outSide);
		}, this);
		this.sortPort(turn.ports['^'+outSide]);
        cells.push({i:yarnAfterIndex(d, n), cell:turn});
	}
//    if (typeof(cross) === 'undefined'){
//        this.addCells(needleBed(n), cells, cross);
//    }
	this.addCells(needleBed(n), cells, cross);

	let frontD;
	let frontN;
	let crossTo = '';
	let crossFrom = '';

	//mark carriers:
	if (needleBed(n)[0] === 'f') {
		frontD = d;
		frontN = n;
	} else { console.assert(needleBed(n)[0] === 'b', "Only f/b at the moment");
		frontD = d;
		if (this.racking === Math.floor(this.racking)) {
			//aligned racking:
			frontN = 'f' + (needleIndex(n)/2 + Math.floor(this.racking));
			crossFrom = 'o' + (d === '+' ? '-' : '+');
			crossTo   = 'x' + (d === '+' ? '-' : '+');
		} else { console.assert(Math.floor(this.racking)+0.25 === this.racking, "quarter pitch please");
			//unaligned (e.g. quarter pitch) racking:
			if (d === '+') {
				frontN = 'f' + (needleIndex(n)/2 + Math.floor(this.racking) + 1);
				frontD = '-';
				crossFrom = 'o-';
				crossTo   = 'X+';
			} else { console.assert(d === '-', "+/- only");
				frontN = 'f' + (needleIndex(n)/2 + Math.floor(this.racking));
				frontD = '+';
				crossFrom = 'o+';
				crossTo   = 'X-';
			}
		}

		if (cs.length) {
			//detour: also add bridge from back bed

			let cells = [];
			let toFront = new YarnCell();
			toFront.dir = d;
			cs.forEach(function(cn){
				toFront.addSeg(cn,'v' + (d === '+' ? '-' : '+'), crossFrom);
			}, this);

			cells.push({bed:'b', i:yarnAfterIndex(d,n), cell:toFront});

			let fromBack = new YarnCell();
			fromBack.dir = d;

			let front = this.beds['f'].getColumn(yarnAfterIndex(frontD, frontN));
			['-','+'].forEach(function(side){
				(front.length ? front[front.length-1].ports['^' + side] : []).forEach(function(cn) {
					console.assert(cs.indexOf(cn) === -1, "shouldn't be over here");
					fromBack.addSeg(cn, 'v'+side, '^'+side);
				}, this);
			}, this);

			cs.forEach(function(cn){
				fromBack.addSeg(cn, crossTo, '^' + (frontD === '+' ? '-' : '+'));
			}, this);
			this.sortPort(fromBack.ports['^' + (frontD === '+' ? '-' : '+')]);

			cells.push({bed:'f', i:yarnAfterIndex(frontD, frontN), cell:fromBack});

			const cross = {
				yarns:cs.slice(),
				b:'b', i:yarnAfterIndex(d,n), port:crossFrom,
				b2:'f', i2:yarnAfterIndex(frontD,frontN), port2:crossTo,
				type:'y'
			};
			this.addCells('f', cells, cross);
		}
	}

	//record 'after' info:
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		console.assert('before' in c, "must have been brought");
		console.assert(!('after' in c), "must have been brought, thus no after");
		delete c.before;
		c.after = {d:frontD, n:frontN};
	}, this);


};


//Required functions:
CellMachine.prototype.source = function CellMachine_source(source) {
	this.currentSource = source;
};

CellMachine.prototype.setCarriers = function CellMachine_setCarriers(carriers) {
	function makeStyle(cn, ci) {
		//let's do rainbow around full-saturation colors, assuming 10 carriers.
		let hue = (Math.floor((ci*5.5)%10) + 0.5) / 10.0 * 6.0;
		let r, g, b;
		if (hue < 1.0) {
			r = 1.0;
			g = (hue - 0.0);
			b = 0.0
		} else if (hue < 2.0) {
			r = 1.0 - (hue - 1.0);
			g = 1.0;
			b = 0.0;
		} else if (hue < 3.0) {
			r = 0.0;
			g = 1.0;
			b = (hue - 2.0);
		} else if (hue < 4.0) {
			r = 0.0;
			g = 1.0 - (hue - 3.0);
			b = 1.0;
		} else if (hue < 5.0) {
			r = (hue - 4.0);
			g = 0.0;
			b = 1.0;
		} else { /* (hue < 6.0) */
			r = 1.0;
			g = 0.0;
			b = 1.0 - (hue - 5.0);
		}

		function h2(f) {
			let val = Math.max(0, Math.min(255, Math.round(f * 255))).toString(16);
			if (val.length < 2) val = "0" + val;
			console.assert(val.length === 2, "h2 should always produce a pair of hex digits, darn it");
			return val;
		}

		return {color:'#' + h2(r) + h2(g) + h2(b) }
	};

	console.assert(this.carriers.length === 0, "Shouldn't set carriers twice.");
	carriers.forEach(function(c,ci){
		this.carriers.push({name:c, index:ci});
		this.styles[c] = makeStyle(c, ci);
	}, this);
	this.defaultStyles = this.styles;
};

CellMachine.prototype.in = function CellMachine_in(cs) {
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		console.assert(!('in' in c), "Can't 'in' carrier that's not out.");
		c.in = true;
	}, this);
};
CellMachine.prototype.out = function CellMachine_out(cs) {
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		console.assert(('in' in c), "Can't 'out' carrier that's not in.");
		delete c.in;
		if ('after' in c) {
			console.assert(needleBed(c.after.n) === 'f', "carriers are always parked on the front bed.");
			let column = this.beds[needleBed(c.after.n)].getColumn(yarnAfterIndex(c.after.d,c.after.n));
			console.assert(column.length, "can't take a carrier out of an empty yarn column");
			let cell = column[column.length-1];

			//build a new cell that takes out (just) this yarn:
			let csL = cell.ports['^-'];
			let csR = cell.ports['^+'];
			let found = false;
			let newCell = new YarnCell();
			csL.forEach(function (cn2) {
				if (cn2 === cn) {
					console.assert(c.after.d === '+', "carrier in proper column");
					console.assert(!found, "only one instance of carrier");
					newCell.addSeg(cn, 'v-', '');
					found = true;
				} else {
					newCell.addSeg(cn2, 'v-', '^-');
				}
			});
			csR.forEach(function (cn2) {
				if (cn2 === cn) {
					console.assert(c.after.d === '-', "carrier in proper column");
					console.assert(!found, "only one instance of carrier");
					newCell.addSeg(cn, 'v+', '');
					found = true;
				} else {
					newCell.addSeg(cn2, 'v+', '^+');
				}
			});
			console.assert(found, "exactly one seg");
			newCell.styles = cell.styles;

			this.addCells(needleBed(c.after.n), [{i:yarnAfterIndex(c.after.d, c.after.n), cell:newCell}]);

			delete c.after;
		}
	}, this);
};
CellMachine.prototype.inhook = function CellMachine_inhook(cs) {
	this.in(cs); //hook doesn't matter for this code
};
CellMachine.prototype.releasehook = function CellMachine_releasehook(cs) { /* nothing */ };
CellMachine.prototype.outhook = function CellMachine_outhook(cs) {
	this.out(cs); //hook doesn't matter for this code
};

//yarn appears just before location n in direction d:
CellMachine.prototype.yarnInEdge = function CellMachine_yarnInEdge(d, n, cs) {

	{ //HACK: if column containing n isn't empty, bump topRow to be above it:
		const column = this.beds[needleBed(n)].getColumn(needleIndex(n));
		if (column.length) {
			this.topRow = Math.max(this.topRow, column[column.length-1].y + 1);
		}
	}

	this.in(cs);

	cs.forEach(function(cn) {
		let c = this.getCarrier(cn);
		c.before = true; //HORRIBLE HACK (makeAfter complains if carrier isn't '.before')
	}, this);
	const beforeN = (d === '-' ? nextNeedle(n) : previousNeedle(n));
	this.makeAfter(d, beforeN, cs, []);
};

//yarn vanishes just after location n in direction d:
CellMachine.prototype.yarnOutEdge = function CellMachine_yarnOutEdge(d, n, cs) {
	const afterN = (d === '+' ? nextNeedle(n) : previousNeedle(n));
	this.bringCarriers(d, afterN, cs);
	//more HACKS to fix up yarn carrier metadata:
	cs.forEach(function(cn){
		let c = this.getCarrier(cn);
		delete c.before;
		c.after = {d:(d === '+' ? '-' : '+'), n:afterN};
	}, this);
	this.out(cs);
}

CellMachine.prototype.stitch = function CellMachine_stitch(l, t) {
	//TODO: set leading / stitch values.
};
CellMachine.prototype.rack = function CellMachine_rack(r) {
	if (typeof(r) !== "number") throw "Racking must be a number.";
	if (!(Math.floor(r) === r || Math.floor(r) + 0.25 === r)) throw "Racking must be an integer or an integer plus 0.25";
	this.racking = r;
};

CellMachine.prototype.loopInEdge = function CellMachine_loopInEdge(d, n, cs) {
	/*this.yarnInEdge(d,n,cs);
	this.tuck(d,n,cs);
	this.yarnOutEdge(d,n,cs); //TODO: advance
	*/

	//build a special 'loop in' face:
	let cell = new LoopCell('i');

	//add loop inputs from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			cell.addOut('v', cn);
		});
	}

	//add knit yarns:
	cs.slice().reverse().forEach(function(cn){
		cell.addOut((d === '+' ? '-' : '+'), cn);
		cell.addOut('^', cn);
		cell.addOut(d, cn);
	}, this);


	this.knitTuck('+', n, [], cell);
};

CellMachine.prototype.loopOutEdge = function CellMachine_loopOutEdge(n) {
	//build a special 'loop out' face:
	let out = new LoopCell('o');

	//add loop inputs from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			out.addOut('v', cn);
		});
	}

	this.knitTuck('+', n, [], out);
};

CellMachine.prototype.knitTuck = function CellMachine_knitTuck(d, n, cs, knitTuck) {
	//Bring carriers on over:
	this.bringCarriers(d, n, cs);

	let cells = [];

	//Turn carriers toward the needle:
	this.makeTurnBefore(d, n, cs, cells);

	//add the face:
	cells.push({i:needleIndex(n), cell:knitTuck});

	//Do clean-up and marking:
	this.makeAfter(d, n, cs, cells);

};

CellMachine.prototype.knit = function CellMachine_knit(d, n, cs) {
	//build a knit face:
	let knit = new LoopCell('k');
	if (cs.length) knit.dir = d;

	//add loop inputs from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			knit.addOut('v', cn);
		});
	}

	cs.slice().reverse().forEach(function(cn){
		knit.addOut((d === '+' ? '-' : '+'), cn);
		knit.addOut('^', cn);
		knit.addOut(d, cn);
	}, this);

	this.knitTuck(d, n, cs, knit);
};

CellMachine.prototype.tuck = function CellMachine_tuck(d, n, cs) {
	//build a tuck face:
	let tuck = new LoopCell('t');
	if (cs.length) tuck.dir = d;

	function addLoops() {
		//add loop inputs from the column:
		let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
		//NOTE: need to mind the back-to-front ordering!
		if (c.length) {
			c[c.length-1].ports['^'].forEach(function (cn) {
				tuck.addOut('v', cn);
				tuck.addOut('^', cn);
			});
		}
	}

	if (needleBed(n) === 'b') addLoops.call(this);

	cs.slice().reverse().forEach(function(cn){
		tuck.addOut((d === '+' ? '-' : '+'), cn);
		tuck.addOut('^', cn);
		tuck.addOut(d, cn);
	}, this);

	if (needleBed(n) === 'f') addLoops.call(this);

	this.knitTuck(d, n, cs, tuck);
};

CellMachine.prototype.split = function CellMachine_split(d, n, n2, cs) {
	//TODO: splitting *nothing* is the same as tucking.

	//Bring carriers on over:
	this.bringCarriers(d, n, cs);

	let cells = [];

	//Turn carriers toward the needle:
	this.makeTurnBefore(d, n, cs, cells);

	//add a pair of faces:
	let xferFrom = new LoopCell((cs.length ? 's' : 'x'));
	if (cs.length) xferFrom.dir = d;

	cs.slice().reverse().forEach(function(cn){
		xferFrom.addOut((d === '+' ? '-' : '+'), cn);
		xferFrom.addOut('^', cn);
		xferFrom.addOut(d, cn);
	}, this);

	cells.push({i:needleIndex(n), cell:xferFrom});

	let xferTo = new LoopCell((cs.length ? 'S' : 'X'));
	if (cs.length) xferTo.dir = d;

	cells.push({bed:needleBed(n2), i:needleIndex(n2), cell:xferTo});

	let fromPort = (needleBed(n)[0] === 'f' ? 'x' : 'o');
	let toPort = (needleBed(n)[0] === 'f' ? 'o' : 'x');

	const cross = {
		yarns:[],
		b:needleBed(n), i:needleIndex(n),
		b2:needleBed(n2), i2:needleIndex(n2),
		type:(cs.length === 0 ? 'x' : 's')
	};
	console.assert('i' in cross && 'i2' in cross, "cross should have indices for from and to");

	function addToLoops() {
		//add loops under the target:
		let c2 = this.beds[needleBed(n2)].getColumn(needleIndex(n2));
		if (c2.length) {
			c2[c2.length-1].ports['^'].forEach(function (cn) {
				xferTo.addOut('v', cn);
				xferTo.addOut('^', cn);
			});
		}
	}

	if (needleBed(n2)[0] === 'b') addToLoops.call(this);

	//add loop connections from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			xferFrom.addOut('v', cn);
			xferFrom.addOut(fromPort, cn);
			xferTo.addOut(toPort, cn);
			xferTo.addOut('^', cn);
			cross.yarns.push(cn); //<-- add yarn to crossing
		});
	}

	if (needleBed(n2)[0] === 'f') addToLoops.call(this);

	//Do clean-up and marking:
	this.makeAfter(d, n, cs, cells, cross);
};

CellMachine.prototype.miss = function CellMachine_miss(d, n, cs) {
	//build a miss face:
	let miss = new LoopCell('m');

	//add loop inputs from the column:
	let c = this.beds[needleBed(n)].getColumn(needleIndex(n));
	if (c.length) {
		c[c.length-1].ports['^'].forEach(function (cn) {
			miss.addOut('v', cn);
			miss.addOut('^', cn);
		});
	}

	cs.slice().reverse().forEach(function(cn){
		miss.addOut((d === '+' ? '-' : '+'), cn);
		miss.addOut(d, cn);
	}, this);

	this.knitTuck(d, n, cs, miss);
};

CellMachine.prototype.pause = function CellMachine_pause() { /* nothing */ };

CellMachine.prototype['x-stitch-number'] = function Cellmachine_x_stitch_number(args) { };

CellMachine.prototype['x-vis-color'] = function Cellmachine_x_vis_color(args) {
	let toks = Array.from(arguments);
	let color = toks.shift();
	let cs = toks;
	let key = cs.join(' ');

	//colors gets copied before update (so that cells can reference colors at their moment of creation):
	let oldStyles = this.styles;
	this.styles = {};
	Object.assign(this.styles, oldStyles);

	//update colors:
	if (color === 'auto') {
		if (key in this.defaultStyles) {
			this.styles[key] = this.defaultStyles[key]
		} else {
			delete this.styles[key];
		}
	} else {
		this.styles[key] = {color:color};
	}
};

//used to stretch loops/yarns to the current topRow:
CellMachine.prototype.stretchLoops = function CellMachine_stretchLoops() {
	this.topRow += 1;
	let y = this.topRow;
	for (let b in this.beds) {
		let bed = this.beds[b];
		for (let i = bed.minIndex; i <= bed.maxIndex; ++i) {
			let column = bed.getColumn(i, false);
			if (column === null) continue;
			if (column.length === 0) continue;

			if (i % 2 === 0) {
				let cs = column[column.length-1].ports['^'];
				if (cs.length === 0) continue;

				while (column[column.length-1].y < y) {
					let empty = new LoopCell('m');
					empty.y = column[column.length-1].y + 1;
					cs.forEach(function (cn) {
						empty.addOut('v', cn);
						empty.addOut('^', cn);
					});
					empty.styles = column[column.length-1].styles;
					column.push(empty);
				}
			} else {
				let csL = column[column.length-1].ports['^-'];
				let csR = column[column.length-1].ports['^+'];
				if (csL.length === 0 && csR.length === 0) continue;

				while (column[column.length-1].y < y) {
					let empty = new YarnCell();
					empty.y = column[column.length-1].y + 1;
					csL.forEach(function (cn) {
						empty.addSeg(cn, 'v-', '^-');
					});
					csR.forEach(function (cn) {
						empty.addSeg(cn, 'v+', '^+');
					});
					empty.styles = column[column.length-1].styles;
					column.push(empty);
				}
			}

		}
	}
};

if (typeof(module) !== "undefined") {
	module.exports.CellMachine = CellMachine;
}

return {parseKnitout, CellMachine};`);function z(e,t,n){return{design:n.design?d({...e,...n.design}):e,plan:n.plan?{...t,...n.plan}:t}}var B=n();function V({value:e,clock:t}){let[n,r]=(0,R.useState)(e),i=(0,R.useRef)(e);return(0,R.useEffect)(()=>{if(e===void 0)return;let n=i.current;if(n===void 0||n===e||!t&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){i.current=e,r(e);return}let a=performance.now(),o=0,s=c=>{let l=t?I(t,c):Math.min(1,(c-a)/520);i.current=n+(e-n)*(t?l:1-(1-l)**3),r(i.current),l<1&&(o=requestAnimationFrame(s))};return o=requestAnimationFrame(s),()=>cancelAnimationFrame(o)},[e,t]),(0,B.jsx)(`span`,{className:`kr-price-num`,"aria-label":e===void 0?`Checking price`:`Estimated price `+D(e),children:(0,B.jsx)(`span`,{"aria-hidden":!0,children:n===void 0||e===void 0?`…`:D(n)})})}function H({estimate:e}){let t=e.cost,n=[[`Garment yarn`,t.garment,`yarn`],[`Waste yarn & draw thread`,t.waste,`waste`],[`Machine time`,t.machine,`machine`],[`Linking & finishing`,t.linking,`linking`]];return(0,B.jsxs)(`div`,{className:`kr-breakdown`,children:[(0,B.jsx)(`h3`,{children:`Where your money goes`}),(0,B.jsx)(`div`,{className:`kr-split`,"aria-hidden":!0,children:[...n,[`Margin`,e.margin,`margin`]].map(([e,t,n])=>(0,B.jsx)(`i`,{className:n,style:{flexGrow:t}},e))}),(0,B.jsxs)(`dl`,{className:`kr-cost`,children:[n.map(([e,t,n])=>(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`dt`,{children:[(0,B.jsx)(`i`,{className:`kr-dot `+n}),e]}),(0,B.jsx)(`dd`,{children:D(t)})]},e)),(0,B.jsxs)(`div`,{className:`sum`,children:[(0,B.jsx)(`dt`,{children:`Cost to make`}),(0,B.jsx)(`dd`,{children:D(t.total)})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:`Gross margin`}),(0,B.jsx)(`dd`,{children:D(e.margin)})]}),(0,B.jsxs)(`div`,{className:`price`,children:[(0,B.jsx)(`dt`,{children:`Estimated price`}),(0,B.jsx)(`dd`,{children:D(e.price)})]})]})]})}function ee({design:e,fitting:t,plan:n,items:r,active:o,applied:s,busy:l,done:u,estimate:d,note:f,change:p,swap:m}){let h=a(e=>e.undo),g=a(e=>e.redo),_=a(i),v=a(c),y=r.filter(e=>e.kind===`same-look`&&e.id!==`panels`),b=r.filter(e=>e.kind===`changes-look`&&e.available),x=n.rate===`production`?o.some(e=>e.id===`factory`&&e.available):r.some(e=>e.id===`factory`&&e.after!==null),S=t=>t.visual&&t.after?{...z(e,n,t.apply),id:t.id,focus:t.id===`rib-trims`?t.apply.design?.hem?`hem`:t.apply.design?.cuff?`cuff`:`neck`:void 0,label:t.title,visual:t.visual,price:t.after.price}:void 0,C=t=>t.visual&&t.price!=null?{design:e,plan:t.revert,id:t.id,label:t.title,visual:t.visual,price:t.price}:void 0,w=e=>({onPointerMove:n=>{n.pointerType!==`touch`&&e&&!l&&t.preview(e,`pointer`)},onPointerLeave:()=>t.preview(null,`pointer`,e?.id),onFocus:()=>{e&&!l&&t.preview(e,`focus`)},onBlur:()=>t.preview(null,`focus`,e?.id)}),T=(e,n)=>{e&&t.commit(e),n()},E=n.rate===`production`?o.filter(e=>e.id===`factory`).map(C)[0]:r.filter(e=>e.id===`factory`).map(S)[0];return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:`kr-saving-status`,role:`status`,children:l?`Checking ways to keep this look…`:f||`Each saving comes from a checked machine program.`}),(0,B.jsxs)(`div`,{className:`kr-offer-grid`,children:[(0,B.jsxs)(`div`,{className:`kr-offer-column`,children:[(0,B.jsxs)(`section`,{className:`kr-card kr-levers`,children:[(0,B.jsx)(`h3`,{children:`Same sweater, cheaper`}),o.map(e=>(0,B.jsxs)(`label`,{className:`kr-lever`,"data-previewing":t.previewing===e.id,...w(e.available?C(e):void 0),children:[(0,B.jsx)(`input`,{type:`checkbox`,checked:!0,disabled:l||!e.available,onChange:()=>T(C(e),()=>p(e.revert))}),(0,B.jsxs)(`span`,{children:[(0,B.jsx)(`b`,{children:e.title}),(0,B.jsx)(`small`,{children:e.reason??e.why})]}),(0,B.jsx)(`strong`,{children:e.saving===void 0?`On`:e.saving>=0?`−`+D(e.saving):`+`+D(-e.saving)})]},e.id)),y.map(e=>(0,B.jsxs)(`label`,{className:`kr-lever`,"data-previewing":t.previewing===e.id,...w(e.available?S(e):void 0),children:[(0,B.jsx)(`input`,{type:`checkbox`,checked:!1,disabled:!e.available||l,onChange:()=>T(S(e),()=>m(e))}),(0,B.jsxs)(`span`,{children:[(0,B.jsx)(`b`,{children:e.title}),(0,B.jsx)(`small`,{children:e.available?e.why:e.reason})]}),e.available&&(0,B.jsxs)(`strong`,{children:[`−`,D(e.saving)]})]},e.id)),!u&&(0,B.jsx)(`p`,{className:`kr-note`,children:`Measuring options…`}),!!s.length&&(0,B.jsx)(`p`,{className:`kr-note`,children:`Each saving shows the effect of switching that choice off now.`})]}),(0,B.jsxs)(`section`,{className:`kr-card kr-swaps`,children:[(0,B.jsxs)(`header`,{children:[(0,B.jsx)(`h3`,{children:`Cheaper, slightly different`}),(0,B.jsxs)(`div`,{className:`kr-undo`,children:[(0,B.jsx)(`button`,{className:`k-btn small`,disabled:!_||l,onClick:h,children:`Undo`}),(0,B.jsx)(`button`,{className:`k-btn small`,disabled:!v||l,onClick:g,children:`Redo`})]})]}),b.map(e=>(0,B.jsxs)(`button`,{className:`kr-swap`,"data-previewing":t.previewing===e.id,"data-option":e.id,...w(S(e)),disabled:l,onClick:()=>T(S(e),()=>m(e)),children:[(0,B.jsxs)(`span`,{children:[(0,B.jsx)(`b`,{children:e.title}),(0,B.jsx)(`small`,{children:e.why})]}),(0,B.jsxs)(`strong`,{children:[`−`,D(e.saving)]})]},e.id)),!b.length&&(0,B.jsx)(`p`,{className:`kr-note`,children:u?`No design swap reduces this price while keeping your measurements.`:`Checking fabric and colour changes…`})]})]}),(0,B.jsxs)(`div`,{className:`kr-offer-column`,children:[(0,B.jsxs)(`section`,{className:`kr-card kr-run`,children:[(0,B.jsx)(`h3`,{children:`Run size`}),(0,B.jsxs)(`fieldset`,{className:`kr-seg`,children:[(0,B.jsx)(`legend`,{className:`sr-only`,children:`Production rate card`}),[[`sample`,`One-off sample`],[`production`,`Factory run`]].map(([e,t])=>(0,B.jsxs)(`label`,{...w(n.rate===e?void 0:E),className:n.rate===e?`on`:``,children:[(0,B.jsx)(`input`,{type:`radio`,name:`knit-rate`,checked:n.rate===e,disabled:l||n.rate!==e&&!x,onChange:()=>T(E,()=>p({...n,rate:e}))}),t]},e))]}),(0,B.jsx)(`p`,{children:`Factory pricing assumes about 100 or more sweaters. Bulk yarn and shared machine time lower the cost per sweater.`}),(0,B.jsx)(`small`,{children:`Per-sweater estimate · assumed shop rates and carriage speeds.`})]}),d&&(0,B.jsxs)(`section`,{className:`kr-card`,"aria-label":`Cost breakdown for the applied plan`,children:[t.previewing&&(0,B.jsx)(`span`,{className:`k-eyebrow`,children:`Applied plan`}),(0,B.jsx)(H,{estimate:d})]})]})]})]})}var U={front:`#91513c`,back:`#b77b51`,"sleeve-left":`#48786f`,"sleeve-right":`#709989`,neckband:`#b79848`,collar:`#b79848`},W=e=>e.startsWith(`sleeve-`)?e.endsWith(`left`)?`Left sleeve`:`Right sleeve`:e[0].toUpperCase()+e.slice(1);function G({visual:e,reference:t,build:n}){let r=(0,R.useId)(),i=(0,R.useRef)(t),a=(0,R.useRef)(t.wasteGrams);e.loads.some(e=>e.length>1)&&(i.current=e);let[o,s]=(0,R.useState)(0),c=(e.loads.some(e=>e.length>1)?e:i.current).loads.filter(e=>e.length>1),l=c[o%Math.max(1,c.length)]??[],u=[...new Set(e.loads.flat().map(e=>e.panel))],d=l.length>1?l.map(e=>e.panel):u.includes(`sleeve-left`)&&u.includes(`neckband`)?[`sleeve-left`,`neckband`]:u.slice(-2),f=e.loads.filter(e=>e.some(e=>d.includes(e.panel))),p=(0,R.useRef)(null),m=(0,R.useRef)(e),h=d.join(`,`),g=(e,t)=>{let n=e.loads.filter(e=>e.some(e=>d.includes(e.panel))),r=n.findIndex(e=>e.some(e=>e.panel===t)),i=n[r]?.find(e=>e.panel===t);return i&&{width:i.width/e.needles*212,transform:`translate(${4+(i.start-1)/e.needles*212}px,${17+r*24}px)`}};(0,R.useLayoutEffect)(()=>{let t=m.current;if(m.current=e,t===e||!p.current)return;let n=!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,r=[];for(let i of d){let a=g(t,i),o=g(e,i),s=p.current.querySelector(`[data-panel="${i}"]`);s&&a&&o&&a.transform!==o.transform&&r.push(s.animate(n?[{transform:a.transform},{transform:o.transform}]:[{opacity:.3},{opacity:1}],{duration:n?800:165,easing:`ease-out`}))}return()=>r.forEach(e=>e.cancel())},[e,h]),a.current=Math.max(a.current,e.wasteGrams,t.wasteGrams);let _=Math.max(1,a.current);return(0,B.jsxs)(`div`,{className:`kf-inset`,"data-construction":e.construction,"data-waste":e.wasteGrams.toFixed(2),children:[(0,B.jsxs)(`div`,{className:`kf-inset-head`,children:[(0,B.jsx)(`strong`,{children:`Needle bed`}),(0,B.jsxs)(`span`,{children:[e.loadCount,` `,e.loadCount===1?`load`:`loads`]})]}),e.loads.length>0&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`svg`,{ref:p,viewBox:`0 0 220 50`,role:`img`,"aria-label":f.map(e=>e.filter(e=>d.includes(e.panel)).map(e=>W(e.panel)).join(` + `)).join(`, separate load, `)||`Continuous knitting`,children:[(0,B.jsx)(`defs`,{children:(0,B.jsx)(`pattern`,{id:r,width:`4`,height:`6`,patternUnits:`userSpaceOnUse`,children:(0,B.jsx)(`path`,{d:`M1 0v5`,stroke:`#948b79`,strokeWidth:`.8`})})}),[0,1].map(e=>(0,B.jsxs)(`g`,{opacity:e&&f.length===1?.2:1,children:[(0,B.jsx)(`rect`,{x:`4`,y:17+e*24,width:`212`,height:`5`,fill:`url(#`+r+`)`}),(0,B.jsx)(`path`,{d:`M4 ${22+e*24}h212`,stroke:`#9f9582`})]},e)),d.map(t=>{let r=g(e,t);if(!r)return null;let i=n.schematics.find(e=>e.id===t),a=r.width,o=i?.profile.filter(e=>e.spans.length),s=e=>o?.map(t=>[(e?t.spans.at(-1)[1]:t.spans[0][0])/i.widthCm*a,-Math.max(1,t.y/i.heightCm*14)].join(`,`)),c=[...s(!1)??[],...s(!0)?.reverse()??[]].join(` `);return(0,B.jsxs)(`g`,{"data-panel":t,style:{transform:r.transform},children:[(0,B.jsx)(`title`,{children:W(t)}),(0,B.jsx)(`polygon`,{points:c||`0,0 0,-8 ${a},-8 ${a},0`,fill:U[t]})]},t)})]}),(0,B.jsxs)(`div`,{className:`kf-pieces`,children:[d.map(e=>(0,B.jsxs)(`span`,{children:[(0,B.jsx)(`i`,{style:{background:U[e]}}),W(e)]},e)),c.length>1&&(0,B.jsx)(`button`,{type:`button`,"aria-label":`Show next bed load pair`,onClick:()=>s(o+1),children:`↗`})]})]}),!e.loads.length&&(0,B.jsx)(`div`,{className:`kf-pieces`,children:e.construction===`tubes`?`Separate tubes`:`One continuous piece`}),(0,B.jsxs)(`div`,{className:`kf-waste`,children:[(0,B.jsx)(`span`,{children:`Waste yarn`}),(0,B.jsx)(`i`,{children:(0,B.jsx)(`b`,{style:{transform:`scaleX(${e.wasteGrams/_})`}})}),(0,B.jsxs)(`strong`,{children:[e.wasteGrams.toFixed(1),` g`]})]})]})}function te(){let e=new Worker(new URL(`/outfitbox-knit/assets/fitting.worker-LEuS0rts.js`,``+import.meta.url),{type:`module`}),t=!1,n=new Map,r=new Map;e.onmessage=({data:e})=>{let t=r.get(e.key);r.delete(e.key),e.surface?(n.size>=5&&n.delete(n.keys().next().value),n.set(e.key,e.surface),t?.resolve(e.surface)):(n.delete(e.key),t?.reject(Error(e.error)))};let i=()=>{t=!0,e.terminate();for(let e of r.values())e.reject(Error(`Surface worker interrupted`));r.clear(),n.clear()};return e.onerror=i,{prepare(i,a,o,s=`standard`){if(t)return Promise.reject(Error(`Surface worker unavailable`));let c=v(i,a,o,s),l=n.get(c);if(l)return Promise.resolve(l);let u=r.get(c);if(u)return u.promise;let d,f,p=new Promise((e,t)=>{d=e,f=t});r.set(c,{promise:p,resolve:d,reject:f});try{e.postMessage({key:c,design:i,measurements:a,plan:o,previewMode:s})}catch(e){r.delete(c),f(e instanceof Error?e:Error(`Could not prepare surface`))}return p},close:i}}var K=e=>JSON.stringify([e.design,e.plan.machineId,e.plan.rate,e.plan.construction,!!e.plan.halfGauge]);function ne(e){return e.focus?e.focus:e.id.startsWith(`fiber-`)||e.id===`solid`||e.id===`two-colors`?`fabric`:e.id===`seamless`?`seam`:e.id===`half-gauge`||e.id===`stockinette`?`stitch`:e.id.startsWith(`shoulder-`)?`shoulder`:e.id===`mock`?`neck`:e.id===`rib-trims`?e.design.hem===`rib-1x1`?`hem`:e.design.cuff===`rib-1x1`?`cuff`:`neck`:`portrait`}var q=e=>e===`whole-garment`?`Whole garment · no linking seams`:e===`tubes`?`Linked at armholes and neck`:`Linked panel seams`;function re({original:e,origin:t,checked:n,measurements:r,children:i}){let a=S(),o=(0,R.useRef)(0),s=(0,R.useRef)(null),c=(0,R.useRef)(null),[u,d]=(0,R.useState)(null),[f,m]=(0,R.useState)(null),[h,g]=(0,R.useState)(!1),[b,C]=(0,R.useState)(),[w,T]=(0,R.useState)(!1),E=(0,R.useRef)(e);n&&(E.current=n);let D=f&&(!n||K(n)===K(f))?f:E.current,O=u??D,k=h?e:O,A=K(k),j=(0,R.useRef)(t),M=(0,R.useRef)(!0),N=(0,R.useRef)({pointer:null,focus:null}),P=(0,R.useCallback)((e,t,n)=>{if(e&&t===`pointer`&&M.current)return;let r=N.current[t];if(!e&&r?.id!==n)return;N.current[t]=e;let i=e??N.current[t===`pointer`?`focus`:`pointer`];d(e=>i&&e&&K(i)===K(e)&&i.id===e.id?e:i)},[]),F=e=>{M.current=!0,N.current={pointer:null,focus:null},m(e),E.current=e,d(null)};(0,R.useLayoutEffect)(()=>{_.setState({slot:s.current});try{c.current=te()}catch{c.current=null}return()=>{c.current?.close(),_.setState({slot:null,frame:void 0,sketchOnly:!1})}},[]);let I=O.id===`factory`?_.getState().frame?.view??`portrait`:ne(O);(0,R.useEffect)(()=>{let e=!0;return T(!0),(async()=>{let t,n=!1;try{if(!c.current)throw Error();t=await c.current.prepare(k.design,r,k.plan,a)}catch{if(!e)return;let i=l(y(k.design,p(r),k.plan),a);t={key:v(k.design,r,k.plan,a),build:i,parts:[],maps:{}},n=!0}if(!e)return;let i=x()||h,s={duration:i?165:800,reduced:i},u={sequence:++o.current,surface:t,construction:k.visual.construction,view:I,clock:s};_.setState({frame:u,sketchOnly:n}),C({outfit:k,frame:u}),T(!1)})(),()=>{e=!1}},[A,k.id,I,h,r,a]),(0,R.useEffect)(()=>{let e=e=>{e.code===`KeyC`&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.preventDefault(),g(!0))},t=e=>{e.code===`KeyC`&&g(!1)},n=()=>g(!1);return window.addEventListener(`keydown`,e),window.addEventListener(`keyup`,t),window.addEventListener(`blur`,n),()=>{window.removeEventListener(`keydown`,e),window.removeEventListener(`keyup`,t),window.removeEventListener(`blur`,n)}},[]);let L=b?.outfit??e,z=b?.frame.surface.build,H=h?`Original`:u?`Preview`:`Applied`,ee=L.visual.construction===`panels`&&D.visual.construction===`ganged`?D.visual:e.visual;return(0,B.jsxs)(`div`,{className:`kf-room`,children:[(0,B.jsxs)(`section`,{className:`kf-portrait`,"aria-label":`Sweater fitting preview`,"data-sequence":b?.frame.sequence,"data-mode":H,"data-option":L.id,"data-yarn":z?.yarn.id,"data-pending":w,"aria-busy":w,children:[(0,B.jsx)(`div`,{className:`kf-canvas`,ref:s}),(0,B.jsxs)(`div`,{className:`kf-top`,children:[(0,B.jsxs)(`div`,{className:`kf-caption`,children:[(0,B.jsxs)(`span`,{className:`kf-eyebrow`,children:[(0,B.jsx)(`i`,{}),H]}),(0,B.jsx)(`h3`,{children:L.design.name}),(0,B.jsx)(`span`,{children:z?.yarn.name??`Fitting your sweater`})]}),(0,B.jsxs)(`div`,{className:`kf-price`,children:[(0,B.jsx)(V,{value:L.price,clock:b?.frame.clock}),(0,B.jsx)(`span`,{children:L.plan.rate===`sample`?`One-off sample`:`Factory run`})]})]}),(0,B.jsxs)(`div`,{className:`kf-bottom`,children:[(0,B.jsx)(`div`,{className:`kf-legend`,children:L.id===`factory`?(0,B.jsx)(`span`,{className:`kf-rate`,children:`Rate only · same fabric`}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`i`,{className:L.visual.construction===`whole-garment`?`whole`:``}),q(L.visual.construction)]})}),(0,B.jsxs)(`button`,{className:`kf-compare`,"aria-label":`Hold to compare`,"aria-pressed":h,"aria-keyshortcuts":`C Space`,title:`Hold to see your original sweater (C)`,onPointerDown:e=>{e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId),g(!0)},onPointerUp:()=>g(!1),onPointerCancel:()=>g(!1),onLostPointerCapture:()=>g(!1),onBlur:()=>g(!1),onKeyDown:e=>{(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),g(!0))},onKeyUp:e=>{(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),g(!1))},children:[(0,B.jsxs)(`svg`,{viewBox:`0 0 18 18`,width:`15`,height:`15`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,"aria-hidden":!0,children:[(0,B.jsx)(`rect`,{x:`2`,y:`3.5`,width:`14`,height:`11`,rx:`2`}),(0,B.jsx)(`path`,{d:`M9 2v14`})]}),`Hold to compare `,(0,B.jsx)(`kbd`,{children:`C`})]})]}),z&&(0,B.jsx)(G,{visual:L.visual,reference:ee,build:z}),(0,B.jsxs)(`span`,{className:`sr-only`,role:`status`,children:[H,` · `,L.label,`. `,q(L.visual.construction),`.`]})]}),(0,B.jsx)(`div`,{className:`kf-options`,onPointerMoveCapture:e=>{M.current=j.current[0]===e.clientX&&j.current[1]===e.clientY,j.current=[e.clientX,e.clientY]},onPointerDownCapture:e=>{j.current=[e.clientX,e.clientY]},children:i({preview:P,commit:F,previewing:h?void 0:u?.id})})]})}var J=34,ie=20,Y=6,X=14e6,ae=e=>{let t=e.replace(`#`,``),n=parseInt(t.length===3?t.replace(/./g,`$&$&`):t.slice(0,6),16)||0;return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255},oe={k:`knit`,p:`purl`,t:`tuck`};function se({chart:e,palette:t,colorNames:n}){let r=e.rows.length,i=e.width,a=(0,R.useRef)(null),o=(0,R.useRef)(null),s=Math.max(4,Math.min(28,Math.floor(Math.sqrt(X/Math.max(1,(i+2)*(r+2)))))),[c,l]=(0,R.useState)(0),[u,d]=(0,R.useState)(``),f=Math.min(s,Math.max(2,c||6));(0,R.useLayoutEffect)(()=>{let e=a.current;if(!e)return;let t=e.clientWidth-J-12;l(Math.max(2,Math.min(s,Math.floor(t/Math.max(1,i))||2,10)))},[e,i,s]);let p=J+i*f+12,m=12+r*f+ie,h=(0,R.useCallback)(()=>{let n=o.current;if(!n)return;let a=Math.max(1,Math.min(2,window.devicePixelRatio||1,Math.sqrt(X/(p*m))));n.width=Math.round(p*a),n.height=Math.round(m*a);let s=n.getContext(`2d`);if(!s)return;s.setTransform(a,0,0,a,0,0);let c=getComputedStyle(n),l=c.getPropertyValue(`--muted`).trim()||`#888`,u=c.getPropertyValue(`--kr-check-a`).trim()||`#e8e6ef`,d=c.getPropertyValue(`--kr-check-b`).trim()||`#f4f3f8`;s.clearRect(0,0,p,m);let h=Y,g=e=>h+(r-1-e)*f,_=Math.max(4,Math.min(8,f));s.fillStyle=u,s.fillRect(40,h,i*f,r*f),s.fillStyle=d;for(let e=0;e*_<r*f;e++)for(let t=e&1;t*_<i*f;t+=2)s.fillRect(40+t*_,h+e*_,Math.min(_,i*f-t*_),Math.min(_,r*f-e*_));let v=+(f>=6);for(let n=0;n<r;n++){let r=e.rows[n],i=g(n);for(let[e,n]of r.spans){let a=e;for(;a<n;){let e=r.colors[a]??0,o=a+1;if(!v)for(;o<n&&(r.colors[o]??0)===e;)o++;s.fillStyle=t[e]??t[0]??`#ccc`,s.fillRect(40+a*f,i,(o-a)*f-v,f-v),a=o}}if(f>=6)for(let[e,n]of r.spans)for(let a=e;a<n;a++){let e=r.ops[a];if(e===`k`||!e)continue;s.fillStyle=ae(t[r.colors[a]??0]??`#888`)>.55?`rgba(20,16,40,0.78)`:`rgba(255,255,255,0.88)`;let n=40+a*f+(f-v)/2,o=i+(f-v)/2;if(e===`p`)s.beginPath(),s.arc(n,o,Math.max(1.2,f*.16),0,Math.PI*2),s.fill();else{s.beginPath();let e=Math.max(2,f*.22);s.moveTo(n-e,o-e*.5),s.lineTo(n,o+e),s.lineTo(n+e,o-e*.5),s.lineWidth=Math.max(1,f*.09),s.strokeStyle=s.fillStyle,s.stroke()}}}s.font=`600 10px ui-monospace, SFMono-Regular, Menlo, monospace`,s.fillStyle=l,s.strokeStyle=l,s.globalAlpha=.9,s.lineWidth=1,s.textAlign=`right`,s.textBaseline=`middle`;let y=f>=5?10:20;for(let e=y;e<=r;e+=y){let t=g(e-1)+f/2;s.fillText(String(e),29,t),s.beginPath(),s.moveTo(32,t),s.lineTo(35,t),s.stroke()}s.textAlign=`center`,s.textBaseline=`top`;let b=f>=5?10:20,x=h+r*f;for(let e=b;e<=i;e+=b){let t=40+(e-1)*f+f/2;s.fillText(String(e),t,x+5),s.beginPath(),s.moveTo(t,x+1),s.lineTo(t,x+4),s.stroke()}s.globalAlpha=1},[e,t,r,i,f,p,m]);(0,R.useEffect)(()=>{h()},[h]),(0,R.useEffect)(()=>{let e=new MutationObserver(h),t=o.current?.closest(`.knit-root`);return t&&e.observe(t,{attributes:!0,attributeFilter:[`data-knit-theme`]}),()=>e.disconnect()},[h]);let g=(0,R.useCallback)((e,t,n)=>{let r=a.current,i=Math.max(2,Math.min(s,Math.round(e)));if(!r||i===f)return;let o=t??r.clientWidth/2,c=n??r.clientHeight/2,u=(r.scrollLeft+o-J-Y)/f,d=(r.scrollTop+c-Y)/f;l(i),requestAnimationFrame(()=>{r.scrollLeft=u*i+J+Y-o,r.scrollTop=d*i+Y-c})},[f,s]),_=(0,R.useRef)({z:f,zoomTo:g});_.current={z:f,zoomTo:g},(0,R.useEffect)(()=>{let e=a.current;if(!e)return;let t=t=>{if(!(t.ctrlKey||t.metaKey))return;t.preventDefault();let n=e.getBoundingClientRect();_.current.zoomTo(_.current.z*Math.exp(-t.deltaY*.01),t.clientX-n.left,t.clientY-n.top)};e.addEventListener(`wheel`,t,{passive:!1});let n=new Map,r=0,i=0,o=()=>{let[e,t]=[...n.values()];return Math.hypot(e.x-t.x,e.y-t.y)},s=e=>{n.set(e.pointerId,{x:e.clientX,y:e.clientY}),n.size===2&&(r=o(),i=_.current.z)},c=t=>{if(n.has(t.pointerId)&&(n.set(t.pointerId,{x:t.clientX,y:t.clientY}),n.size===2&&r>0)){let[t,a]=[...n.values()],s=e.getBoundingClientRect();_.current.zoomTo(i*o()/r,(t.x+a.x)/2-s.left,(t.y+a.y)/2-s.top)}},l=e=>{n.delete(e.pointerId),r=0};return e.addEventListener(`pointerdown`,s),e.addEventListener(`pointermove`,c),e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l),()=>{e.removeEventListener(`wheel`,t),e.removeEventListener(`pointerdown`,s),e.removeEventListener(`pointermove`,c),e.removeEventListener(`pointerup`,l),e.removeEventListener(`pointercancel`,l)}},[]);let v=t=>{if(t.pointerType===`touch`)return;let a=o.current;if(!a)return;let s=a.getBoundingClientRect(),c=Math.floor((t.clientX-s.left-J-Y)/f),l=Math.floor((t.clientY-s.top-Y)/f),u=r-1-l,p=e.rows[u];if(!p||c<0||c>=i||!p.ops[c])return d(``);let m=p.colors[c]??0;d(`Row ${u+1}, stitch ${c+1} · ${oe[p.ops[c]]} · ${n[m]??`colour `+(m+1)}`)},y=e.trimGauge,b=Math.min(y?.rows??0,r),x=!!y&&b===r,S=(i*10/(x?y.stitchesPer10cm:e.stitchesPer10cm)).toFixed(0),C=(b*10/(y?.rowsPer10cm??e.rowsPer10cm)+(r-b)*10/e.rowsPer10cm).toFixed(0),w=(0,R.useMemo)(()=>{let t=0;for(let n of e.rows)for(let[e,r]of n.spans)t+=r-e;return t},[e]);return(0,B.jsxs)(`div`,{className:`kr-chart`,children:[(0,B.jsxs)(`div`,{className:`kr-chart-bar`,children:[(0,B.jsxs)(`div`,{className:`kr-chart-stats`,"aria-label":`Chart facts`,children:[(0,B.jsxs)(`span`,{children:[(0,B.jsxs)(`b`,{children:[i,` × `,r]}),` stitches`]}),(0,B.jsxs)(`span`,{children:[(0,B.jsxs)(`b`,{children:[e.stitchesPer10cm,` × `,e.rowsPer10cm]}),` per 10 cm`]}),(0,B.jsxs)(`span`,{children:[`≈ `,S,` × `,C,` cm`]}),(0,B.jsxs)(`span`,{children:[`×`,e.quantity,` `,e.quantity===1?`piece`:`pieces`]}),(0,B.jsxs)(`span`,{children:[w.toLocaleString(),` stitches each`]})]}),(0,B.jsxs)(`div`,{className:`kr-zoom`,role:`group`,"aria-label":`Zoom`,children:[(0,B.jsx)(`button`,{className:`k-icon-btn`,onClick:()=>g(f-2),"aria-label":`Zoom out`,disabled:f<=2,children:`−`}),(0,B.jsx)(`input`,{type:`range`,min:2,max:s,value:f,onChange:e=>g(+e.target.value),"aria-label":`Zoom level`,"aria-valuetext":`${f} pixels per stitch`}),(0,B.jsx)(`button`,{className:`k-icon-btn`,onClick:()=>g(f+2),"aria-label":`Zoom in`,disabled:f>=s,children:`+`})]})]}),(0,B.jsx)(`div`,{ref:a,className:`kr-chart-scroll`,tabIndex:0,role:`region`,"aria-label":`Stitch chart, ${i} by ${r}. Scroll to pan; hold Ctrl or ⌘ and scroll to zoom.`,children:(0,B.jsx)(`canvas`,{ref:o,style:{width:p,height:m},onPointerMove:v,onPointerLeave:()=>d(``),role:`img`,"aria-label":`Stitch chart picture. Bottom row is the cast-on edge.`})}),(0,B.jsx)(`p`,{className:`kr-chart-hint`,"aria-live":`off`,children:u||`Bottom row is the cast-on edge · dot = purl · chevron = tuck · ⌘/Ctrl + scroll or pinch to zoom`})]})}var Z=e=>e.fileName??(e.load?`load-`+e.load.join(`-and-`):e.panel)+(e.part?`-part-${e.part.index}`:``),ce=e=>(e.fileName??e.load?.join(` + `)??e.panel).replace(`sleeve-left`,`left sleeve`).replace(`sleeve-right`,`right sleeve`)+(e.part?` · piece ${e.part.index} of ${e.part.count}`:``);function le({result:e,designName:t,construction:n}){let[r,i]=(0,R.useState)(),[a,s]=(0,R.useState)(`front`),[c,l]=(0,R.useState)(!1),[u,d]=(0,R.useState)(``),[f,p]=(0,R.useState)([]);(0,R.useEffect)(()=>{let e=!0;return h(()=>import(`./backends-Df68tDB1.js`).then(t=>{e&&i(t)}),[]).catch(()=>{e&&i(null)}),()=>{e=!1}},[]);let m=e.programs.find(e=>Z(e)===a)??e.programs[0],g=e.machine.knitoutMachine===`Kniterate`,_=e.machine.id===`swg091n2-15`,v=g?!!r?.toKniterate:!_||!!r?.shimaReadyKnitout,y=(t.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`sweater`)+`-`+Z(m);return(0,B.jsxs)(`div`,{className:`kr-files`,children:[(0,B.jsxs)(`label`,{children:[`Panel `,(0,B.jsx)(`select`,{"aria-label":`Panel`,value:Z(m),disabled:c,onChange:e=>{s(e.target.value),d(``),p([])},children:e.programs.map(e=>(0,B.jsx)(`option`,{value:Z(e),children:n===`whole-garment`?`Whole sweater`:ce(e)},Z(e)))})]}),(0,B.jsxs)(`div`,{className:`kr-actions`,children:[(0,B.jsxs)(`button`,{className:`k-btn primary small`,disabled:c||!v,onClick:async()=>{if(v&&!c){l(!0),p([]);try{let e=m.knitout;if(g&&r?.toKniterate){let t=await r.toKniterate(e);e=t.kcode,p(t.messages??[])}else _&&r?.shimaReadyKnitout&&(e=r.shimaReadyKnitout(m).knitout);if(!e)throw Error(`The converter returned an empty program.`);let t=y+(g?`.kc`:`.k`);L(new Blob([e],{type:`text/plain;charset=utf-8`}),t),d(`Saved ${t}`)}catch(e){d(e instanceof Error?e.message:`Conversion failed. Try this panel again.`)}finally{l(!1)}}},children:[(0,B.jsx)(o,{width:16,height:16}),` `,c?`Preparing panel…`:g?`Download for Kniterate (.kc)`:_?`Download for Shima Seiki (.k)`:`Download panel (.k)`]}),(0,B.jsx)(`button`,{className:`k-btn small`,disabled:!r?.openInVisualizer,onClick:async()=>{try{await r?.openInVisualizer?.(m.knitout,y+`.k`)}catch(e){d(e instanceof Error?e.message:`Could not open the visualizer.`)}},children:`Open in the CMU knitout visualizer`})]}),(0,B.jsx)(`small`,{children:r===void 0?`Loading machine tools…`:v?_?`Send the selected program to the lab’s knitout-to-dat converter.`:`Download each bed load, then link the pieces.`:`The converter is unavailable in this build.`}),u&&(0,B.jsx)(`p`,{className:`kr-note`,role:`status`,children:u}),!!f.length&&(0,B.jsxs)(`details`,{className:`kr-warn`,children:[(0,B.jsxs)(`summary`,{children:[`Converter notes (`,f.length,`)`]}),(0,B.jsx)(`ul`,{children:f.map((e,t)=>(0,B.jsx)(`li`,{children:e},t))})]})]})}var Q={back:`Back`,front:`Front`,"sleeve-left":`Left sleeve`,"sleeve-right":`Right sleeve`,neckband:`Neckband`,collar:`Collar`},ue=[`chest`,`hem`,`upperArm`,`cuff`,`acrossShoulder`,`neckWidth`],$=e=>`${Math.round(e*10)/10} cm`;function de({onClose:e}){let t=a(e=>e.design),n=a(e=>e.setProduction),r=w(),i=T(t),o=C(t),c=O(t,r.measurements,i),[l,u]=(0,R.useState)(null),[p,h]=(0,R.useState)(!1),g=!!l,_=(0,R.useRef)([0,0]),[v,y]=(0,R.useState)([]),[b,x]=(0,R.useState)(``),[S,k]=(0,R.useState)(``),j=M(t,r.measurements,i),N=(0,R.useRef)(void 0);(0,R.useEffect)(()=>(h(!1),()=>{N.current?.terminate()}),[j]);let F=E(t,r.measurements,i,g&&!p),I=f(t.yarnId).machineGauge,L=[[7,`Kniterate · 7G`],[15,`Shima Seiki SWG · 15G`]];I!==7&&I!==15&&L.push([I,`Original yarn · ${I}G`]);let z=(e,t)=>{k(``),y([]),n(r.id,e,t)},V=e=>{z({...i,machineId:m(e).id,construction:`panels`,halfGauge:!1}),x(`Switched to ${e}G yarn and the closest stock colours for this machine.`)},H=c.status===`ready`?c.result.estimate:void 0,U=e=>{_.current=[e.clientX,e.clientY],c.status===`ready`&&(u({id:`original`,label:t.name,design:t,plan:i,visual:c.visual,price:c.result.estimate.price}),h(!0),k(``),y([]),N.current=P(t,r.measurements,i,e=>{if(h(!1),e.status===`error`){k(e.message);return}y(e.applied);let t=e.applied.reduce((e,t)=>e+t.saving,0);k(t?`Same sweater · ${D(t)} less per sweater.`:`You already have the lowest measured same-look price.`),e.applied.length&&n(r.id,e.plan)}))},W=(0,R.useCallback)(()=>{g?(N.current?.terminate(),h(!1),u(null)):e()},[g,e]),G=(0,R.useMemo)(()=>o.design.palette.map(e=>o.yarn.colors.find(t=>t.hex.toLowerCase()===e.toLowerCase())?.name??e),[o]);return(0,B.jsx)(s,{title:g?`Make it cheaper`:`Your sweater, made to measure`,onClose:W,wide:!0,className:`kr-sheet`+(g?` kr-cheap-sheet`:``),children:l?(0,B.jsx)(re,{origin:_.current,original:l,measurements:r.measurements,checked:c.status===`ready`?{design:t,plan:i,visual:c.visual,price:c.result.estimate.price,id:v.at(-1)?.id??`current`,label:v.at(-1)?.title??t.name}:void 0,children:e=>(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(ee,{fitting:e,design:t,plan:i,items:F.items,active:F.active,applied:v,busy:p,done:F.done,estimate:H,note:F.error||S,change:z,swap:e=>{e.available&&z({...i,...e.apply.plan},e.apply.design?d({...t,...e.apply.design}):void 0)}}),(0,B.jsx)(_e,{ko:c})]})}):(0,B.jsxs)(`div`,{className:`kr`,children:[(0,B.jsx)(fe,{build:o,est:H,rate:i.rate,onCheapen:H?U:void 0}),(0,B.jsxs)(`section`,{className:`kr-card kr-production`,"aria-label":`Machine`,children:[(0,B.jsx)(`header`,{className:`kr-card-head`,children:(0,B.jsx)(`h3`,{children:`Machine`})}),(0,B.jsxs)(`fieldset`,{className:`kr-seg`,children:[(0,B.jsx)(`legend`,{className:`sr-only`,children:`Choose a knitting machine`}),L.map(([e,t])=>(0,B.jsxs)(`label`,{className:i.machineId===m(e).id?`on`:``,children:[(0,B.jsx)(`input`,{type:`radio`,name:`knit-machine`,checked:i.machineId===m(e).id,onChange:()=>V(e)}),t]},e))]}),(0,B.jsx)(`p`,{className:`kr-note`,role:`status`,children:b||`Choose a machine to match its yarn and stock colours to your design.`}),(0,B.jsx)(_e,{ko:c}),c.status===`error`&&i.construction!==`panels`&&(0,B.jsx)(`button`,{className:`k-btn small`,onClick:()=>z({...i,construction:`panels`}),children:`Use separate panels`}),c.status===`ready`&&A(c.result)&&(0,B.jsx)(le,{designName:o.design.name,result:c.result,construction:c.construction},c.result.machine.id),(0,B.jsxs)(`p`,{className:`kr-credit`,children:[`Machine tools by the `,(0,B.jsx)(`a`,{href:`https://textiles.cs.cmu.edu/`,target:`_blank`,rel:`noreferrer`,children:`CMU Textiles Lab`}),`.`]})]}),(0,B.jsxs)(`div`,{className:`kr-cols`,children:[(0,B.jsx)(me,{finished:o.finished,graded:o.schematics.some(e=>!!e.grades?.length)}),c.status===`ready`&&(0,B.jsx)(he,{build:o,ko:c,colorNames:G,halfGauge:!!i.halfGauge})]}),(0,B.jsx)(ve,{build:o,colorNames:G})]})})}function fe({build:e,est:t,rate:n,onCheapen:r}){let{design:i,yarn:a}=e;return(0,B.jsxs)(`section`,{className:`kr-hero`,"aria-label":`Summary`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`div`,{className:`k-eyebrow`,children:[a.name,` · `,i.palette.length,` `,i.palette.length===1?`colour`:`colours`]}),(0,B.jsx)(`h3`,{className:`k-title kr-hero-name`,children:i.name}),i.remixOf&&(0,B.jsxs)(`div`,{className:`kr-sub`,children:[`Remix of ‘`,i.remixOf.name,`’`]})]}),(0,B.jsxs)(`div`,{className:`kr-hero-price`,children:[(0,B.jsx)(V,{value:t?.price}),(0,B.jsx)(`span`,{className:`kr-sub`,children:n===`production`?`Factory estimate · 100+ sweaters`:`One-off sample estimate`}),r&&(0,B.jsxs)(`button`,{className:`k-btn primary kr-cheapen-btn`,onClick:r,children:[`Make it cheaper `,(0,B.jsx)(`span`,{"aria-hidden":!0,children:`↓`})]})]})]})}function pe({pom:e,bodyLabel:t}){let n=e.bodyCm,r=e.cm,i=Math.min(n,r)*.86,a=Math.max(n,r)*1.06+e.tolCm,o=e=>`${(e-i)/(a-i)*100}%`,s=k(e.easeCm??r-n,e.key),c=r>=n;return(0,B.jsxs)(`li`,{className:`kr-fit-row`,children:[(0,B.jsxs)(`div`,{className:`kr-fit-head`,children:[(0,B.jsx)(`span`,{className:`kr-fit-label`,children:e.label}),(0,B.jsx)(`span`,{className:`kr-word w-${s}`,children:j[s].split(`,`)[0]})]}),(0,B.jsxs)(`div`,{className:`kr-ease`,role:`img`,"aria-label":`${e.label}: ${t} ${$(n)}, sweater ${$(r)}, ${N(e)}, plus or minus ${$(e.tolCm)}`,children:[(0,B.jsx)(`span`,{className:`kr-ease-body`,style:{left:0,width:o(n)}}),(0,B.jsx)(`span`,{className:`kr-ease-gap ${c?``:`neg`}`,style:{left:o(Math.min(n,r)),width:`${Math.abs(r-n)/(a-i)*100}%`}}),(0,B.jsx)(`span`,{className:`kr-ease-tick you`,style:{left:o(n)}}),(0,B.jsx)(`span`,{className:`kr-ease-whisker`,style:{left:o(r-e.tolCm),width:`${e.tolCm*2/(a-i)*100}%`}}),(0,B.jsx)(`span`,{className:`kr-ease-tick`,style:{left:o(r)}})]}),(0,B.jsxs)(`div`,{className:`kr-ease-legend`,children:[(0,B.jsxs)(`span`,{children:[t,` `,(0,B.jsx)(`b`,{children:$(n)})]}),(0,B.jsxs)(`span`,{children:[`sweater `,(0,B.jsx)(`b`,{children:$(r)}),` `,(0,B.jsxs)(`i`,{children:[`±`,e.tolCm]})]})]}),(0,B.jsx)(`p`,{className:`kr-fit-sentence`,children:N(e)})]})}function me({finished:e,graded:t}){let n=b(g),r=e=>{if(n?.kind===`estimated`)return e===`chest`&&n.chestCm!==void 0?`tape measure`:`estimate`;if(n?.kind===`existing`)return`you`;if(n?.kind!==`custom`)return`sample body`;let t=e===`acrossShoulder`?`shoulderWidth`:e;return(t===`chest`||t===`shoulderWidth`||t===`upperArm`)&&n.overrides[t]!==void 0?`your entry`:n.weightKg===void 0?`mannequin`:`estimate`},i=n?.kind===`estimated`?`Estimated body measurements`:n?.kind===`custom`?`Your dress form measurements`:n?.kind===`existing`?`Your saved measurements`:`Sample measurements`,a=e.filter(e=>e.bodyCm!==void 0&&ue.includes(e.key)),o=e.filter(e=>!a.includes(e));return(0,B.jsxs)(`section`,{className:`kr-card`,"aria-labelledby":`kr-fit`,children:[(0,B.jsxs)(`header`,{className:`kr-card-head`,children:[(0,B.jsx)(`h3`,{id:`kr-fit`,children:t?`Base fit`:`Fit`}),(0,B.jsx)(`span`,{className:`k-chip kr-chip`,children:i})]}),t&&(0,B.jsx)(`p`,{className:`kr-note`,children:`These measurements size the base sweater. The stitch charts and linking instructions include the changes to each piece from matched edges.`}),a.length>0&&(0,B.jsx)(`ul`,{className:`kr-fit-list`,children:a.map(e=>(0,B.jsx)(pe,{pom:e,bodyLabel:r(e.key)},e.key))}),o.length>0&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`div`,{className:`k-eyebrow kr-gap`,children:`Lengths & shapes`}),(0,B.jsx)(`dl`,{className:`kr-lengths`,children:o.map(e=>(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:e.label}),(0,B.jsxs)(`dd`,{children:[$(e.cm),e.bodyCm!==void 0&&(0,B.jsxs)(`i`,{children:[` · `,r(e.key),` `,$(e.bodyCm)]})]})]},e.key))})]})]})}function he({build:e,ko:t,colorNames:n,halfGauge:r}){let i=t.result.estimate,a=Math.max(1,...i.yarnGrams.map(e=>e.grams));return(0,B.jsxs)(`section`,{className:`kr-card`,"aria-labelledby":`kr-make`,children:[(0,B.jsx)(`header`,{className:`kr-card-head`,children:(0,B.jsx)(`h3`,{id:`kr-make`,children:`Make`})}),(0,B.jsxs)(`div`,{className:`k-eyebrow kr-gap`,children:[`Yarn · `,e.yarn.name]}),(0,B.jsxs)(`ul`,{className:`kr-yarn`,children:[i.yarnGrams.map(e=>(0,B.jsxs)(`li`,{children:[(0,B.jsx)(`span`,{className:`kr-swatch`,style:{background:e.hex},"aria-hidden":!0}),(0,B.jsx)(`span`,{className:`kr-yarn-name`,children:n[e.color]??e.hex}),(0,B.jsx)(`span`,{className:`kr-yarn-bar`,"aria-hidden":!0,children:(0,B.jsx)(`i`,{style:{width:`${e.grams/a*100}%`,background:e.hex}})}),(0,B.jsxs)(`b`,{children:[Math.round(e.grams),` g`]})]},e.color)),i.auxiliaryYarnGrams.map(e=>(0,B.jsxs)(`li`,{children:[(0,B.jsx)(`span`,{className:`kr-swatch auxiliary`,"aria-hidden":!0}),e.role,(0,B.jsx)(`span`,{}),(0,B.jsxs)(`b`,{children:[Math.round(e.grams),` g`]})]},e.carrier))]}),(0,B.jsxs)(`div`,{className:`kr-tiles`,children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`b`,{children:[Math.round(i.totalYarnGrams),` g`]}),(0,B.jsx)(`span`,{children:`yarn in total`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`b`,{children:F(i.machineMinutes)}),(0,B.jsx)(`span`,{children:`on the machine`})]}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`b`,{children:F(i.linkingMinutes)}),(0,B.jsx)(`span`,{children:`linking & finishing`})]})]}),e.design.assembly&&(0,B.jsx)(ge,{name:e.design.name,lines:u(e,t.result.machine,r)}),(0,B.jsx)(H,{estimate:i}),(0,B.jsx)(`p`,{className:`kr-note`,children:`Estimated from the program using assumed shop rates, yarn consumption and carriage speeds.`})]})}function ge({name:e,lines:t}){return(0,B.jsxs)(`details`,{className:`kr-assembly`,children:[(0,B.jsx)(`summary`,{children:`Panel linking instructions`}),t.length?(0,B.jsx)(`ol`,{children:t.map((e,t)=>(0,B.jsx)(`li`,{children:e},t))}):(0,B.jsx)(`p`,{children:`All pattern edges are open.`}),(0,B.jsx)(`button`,{type:`button`,className:`k-btn small`,onClick:()=>{let n=[e,`Panel linking instructions`,``,...t.map((e,t)=>t+1+`. `+e)].join(`
`);L(new Blob([n],{type:`text/plain;charset=utf-8`}),`sweater-assembly.txt`)},children:`Download linking instructions`})]})}function _e({ko:e}){if(e.status===`loading`)return(0,B.jsxs)(`div`,{className:`kr-pending`,role:`status`,children:[(0,B.jsx)(`span`,{className:`kr-spin`,"aria-hidden":!0}),`Checking every stitch…`]});if(e.status===`error`)return(0,B.jsx)(`p`,{role:`alert`,children:e.message});let t=e.result.diagnostics.filter(e=>e.level!==`info`),n=!A(e.result);return(0,B.jsxs)(`div`,{className:`kr-machine`,children:[n?(0,B.jsx)(`div`,{className:`kr-notready`,children:`Not machine-ready yet`}):(0,B.jsxs)(`div`,{className:`kr-ready`,children:[(0,B.jsx)(r,{width:26,height:26,strokeWidth:3}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`b`,{children:`Machine-ready ✓`}),(0,B.jsxs)(`span`,{children:[`Checked on `,e.result.machine.name,` · `,e.construction,` · every stitch simulated`]})]})]}),t.length>0&&(0,B.jsx)(`ul`,{className:`kr-diags`,"aria-label":`Things to know`,children:t.filter((e,n)=>t.findIndex(t=>t.code===e.code&&t.panel===e.panel)===n).map((e,t)=>(0,B.jsxs)(`li`,{className:`k-rule`,"data-level":e.level,children:[e.message,e.panel?` (${Q[e.panel]??e.panel})`:``]},t))})]})}function ve({build:e,colorNames:t}){let[n,r]=(0,R.useState)(e.charts[0]?.panel??`back`),i=e.charts.find(e=>e.panel===n)??e.charts[0];return i?(0,B.jsxs)(`section`,{className:`kr-card kr-wide`,"aria-labelledby":`kr-charts`,children:[(0,B.jsx)(`header`,{className:`kr-card-head`,children:(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`h3`,{id:`kr-charts`,children:`Stitch charts`}),(0,B.jsx)(`p`,{className:`kr-sub`,children:`See exactly how it’ll be knit — one square per stitch.`})]})}),(0,B.jsx)(`div`,{className:`kr-tabs`,role:`tablist`,"aria-label":`Chart panels`,children:e.charts.map(e=>(0,B.jsx)(`button`,{role:`tab`,"aria-selected":e.panel===i.panel,className:e.panel===i.panel?`on`:``,onClick:()=>r(e.panel),children:Q[e.panel]??e.panel},e.panel))}),(0,B.jsx)(se,{chart:i,palette:e.design.palette,colorNames:t},i.panel)]}):null}export{de as default};