// Mini moteur d'affichage pour les problèmes d'échecs (positions + application de coups UCI).
// La validité des solutions est vérifiée à l'avance (voir tools/gen_chess.py).
(function () {
  const GLYPH = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };
  const FILES = "abcdefgh";

  function parseFen(fen) {
    const rows = fen.split(" ")[0].split("/");
    const board = {};
    rows.forEach((row, i) => {
      const rank = 8 - i;
      let f = 0;
      for (const ch of row) {
        if (/\d/.test(ch)) { f += +ch; continue; }
        board[FILES[f] + rank] = ch;
        f++;
      }
    });
    return board;
  }

  function apply(board, uci) {
    const b = Object.assign({}, board);
    const from = uci.slice(0, 2), to = uci.slice(2, 4), promo = uci[4];
    const piece = b[from];
    if (!piece) return b;
    // prise en passant : un pion qui va en diagonale sur une case vide
    if (piece.toLowerCase() === "p" && from[0] !== to[0] && !b[to]) {
      delete b[to[0] + from[1]];
    }
    // roque (par sécurité)
    if (piece.toLowerCase() === "k" && Math.abs(FILES.indexOf(from[0]) - FILES.indexOf(to[0])) === 2) {
      const r = to[1];
      if (to[0] === "g") { b["f" + r] = b["h" + r]; delete b["h" + r]; }
      else { b["d" + r] = b["a" + r]; delete b["a" + r]; }
    }
    delete b[from];
    b[to] = promo ? (piece === piece.toUpperCase() ? promo.toUpperCase() : promo) : piece;
    return b;
  }

  function squares() {
    const out = [];
    for (let r = 8; r >= 1; r--) for (let f = 0; f < 8; f++) out.push(FILES[f] + r);
    return out;
  }

  function isLight(sq) { return (FILES.indexOf(sq[0]) + +sq[1]) % 2 === 1; }

  function moveToFrench(board, uci) {
    const names = { k: "R", q: "D", r: "T", b: "F", n: "C", p: "" };
    const p = board[uci.slice(0, 2)];
    if (!p) return uci;
    const to = uci.slice(2, 4);
    const capture = !!board[to] || (p.toLowerCase() === "p" && uci[0] !== uci[2]);
    let s = names[p.toLowerCase()];
    if (p.toLowerCase() === "p" && capture) s = uci[0];
    s += (capture ? "x" : "") + to;
    if (uci[4]) s += "=" + names[uci[4]];
    return s;
  }

  window.ChessLite = { parseFen, apply, squares, isLight, GLYPH, moveToFrench };
})();
