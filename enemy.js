const MAX_ENEMIES = 6;   // 敵は、同時にこの数まで
const SPARK_COUNT = 14;     // [火花]
const SPARK_LIFE = 0.4;     // [火花]

let sparks;         // [火花]
sparks = [];        // [火花]

function createEnemy(x, y, vx) {
  return { x: x, y: floor.y - 32 - y, w: 32, h: 32, vx: vx, alive: true, moveTimer: 0, move: true };
}

// ② 入れる：敵をまとめて入れる配列（７-６で入れ直すので let）
let enemies = [];
let spawnTimer = 0;   // 敵を出すタイマー
let nextSpawn = 2;    // 次の敵を出すまでの時間（秒）

// 最初の敵を入れ直す（★ main.js の resetGame から呼ばれる）
function resetEnemies() {
  enemies = [];
  enemies.push(createEnemy(200, 0, 80));
  enemies.push(createEnemy(380, 20, -120));
  enemies.push(createEnemy(540, 40, 60));
  spawnTimer = 0;
  nextSpawn = 2;
}

// 敵を時間で出す（タイマーの形・くり返す）
function spawnEnemies(dt) {
  spawnTimer = spawnTimer + dt;
  if (spawnTimer >= nextSpawn) {
    if (enemies.length < MAX_ENEMIES) {
      // 左の端か右の端か、くじで決める
      if (Math.random() < 0.5) {
        enemies.push(createEnemy(0, 40 + Math.random() * 80, 100));                    // 左の端から、右へ
      } else {
        enemies.push(createEnemy(canvas.width - 32, Math.random() * 80, -100));   // 右の端から、左へ
      }
    }
    spawnTimer = 0;
    nextSpawn = 0 + Math.random() * 2;   // 次は 1〜3 秒のどれか
  }
}

// ③ 動かす：配列の敵を1体ずつ取り出して、同じ処理をする
function updateEnemies(dt) {
  for (const enemy of enemies) {
    enemy.moveTimer += dt;
    if (enemy.moveTimer > 1) 
    {
      enemy.move = enemy.move === true ? false : true;
      enemy.moveTimer = 0;
    }
    if (enemy.move)
    {
       enemy.x = enemy.x + enemy.vx * dt;
       // 端を越えたら、位置を戻して、向きを反対に（５-４の跳ね返り）
       if (enemy.x < 0) {
         enemy.x = 0;
         enemy.vx = -enemy.vx;
       }
       if (enemy.x + enemy.w > canvas.width) {
         enemy.x = canvas.width - enemy.w;
         enemy.vx = -enemy.vx;
       }
    }

  }
}

function addSparks(x, y) {                        // [火花]
  for (let i = 0; i < SPARK_COUNT; i++) {         // [火花]
    sparks.push({                                 // [火花]
      x: x, y: y,                                 // [火花]
      vx: (Math.random() * 2 - 1) * 260,          // [火花] 左右にばらばら
      vy: -60 - Math.random() * 300,              // [火花] 上へばらばら
      life: SPARK_LIFE,                           // [火花]
    });                                           // [火花]
  }                                               // [火花]
}                                                 // [火花]

function updateEffects(dt)
{
    for (const s of sparks) {                     // [火花]
      s.vy += GRAVITY * 0.5 * dt;                 // [火花]
      s.x += s.vx * dt;                           // [火花]
      s.y += s.vy * dt;                           // [火花]
      s.life -= dt;                               // [火花]
    }                                             // [火花]
    sparks = sparks.filter((s) => s.life > 0);    // [火花]
}
 
// プレイヤーとぶつかったとき：上から落ちてきたときだけ、敵を倒す
function collideWithEnemies(prevBottom) {
  for (const enemy of enemies) {
    if (aabb(player, enemy) && prevBottom <= enemy.y && player.vy > 0) {
      enemy.alive = false;            // 倒した（状態を書き換える）
      player.vy = -JUMP_SPEED * 2 / 3;    // 踏んだら、少し跳ねる
      player.y -= 3;                  //重なり対策
      score = score + 1;              // 点数を足す（★ main.js の score を書き換える）
      addSparks(player.x, player.y+3);
    }else if (aabb(player, enemy) && player.hitTimer <= 0) {
      player.hp = player.hp - 1;      // 横から当たった：HP を減らす（★ player.js の値を書き換える）
      player.hitTimer = HIT_TIME;     // しばらく当たらない
    }
  }
  enemies = enemies.filter((enemy) => enemy.alive);   // 生きている敵だけを残す
}

// ④ 描く：配列の敵を1体ずつ取り出して描く
function drawEnemies() {
  ctx.fillStyle = "#ff6b6b";
  for (const enemy of enemies) {
    ctx.fillRect(enemy.x, enemy.y, enemy.w, enemy.h);
  }
  ctx.fillStyle = "#e8eeff";
  ctx.fillText("敵 = " + enemies.length, 10, 40);
  
  ctx.fillStyle = "#ffd166";                    // [火花]
  for (const s of sparks) {                     // [火花]
    ctx.globalAlpha = s.life / SPARK_LIFE;      // [火花]
    ctx.fillRect(s.x - 2, s.y - 2, 4, 4);       // [火花]
  }                                             // [火花]
  ctx.globalAlpha = 1;                          // [火花]
}