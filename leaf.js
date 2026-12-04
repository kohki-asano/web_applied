let Leaves =[];

function createLeaf(x, y, rad){
    return { x, y, amp: 0.5, angle:rad, speed:1, fallingspeed:25};
}

function resetLeaf() {
    Leaves = [];
    for (let i=0; i<50; i++)
    {
        Leaves.push(createLeaf(Math.random() * 640, Math.random() * 360, Math.random() * Math.PI * 2));
    }
}

function updateLeaves(dt)
{
    for (const Leaf of Leaves) {
        Leaf.angle += Leaf.speed * dt
        Leaf.x += Math.sin(Leaf.angle) * Leaf.amp;
        Leaf.y += Math.sin(Leaf.angle * 2) * 0.25 + Leaf.fallingspeed * dt;
        if (Leaf.y > floor.y){
            Leaf.x = Math.random() * 640;
            Leaf.y = 0;
        }
    }
}

function drawLeaves()
{
    ctx.fillStyle = "#24982e";
    for (const Leaf of Leaves) {
        ctx.fillRect(Leaf.x - 5, Leaf.y - 2.5, 10, 5);
    }
}