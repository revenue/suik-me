// Prints the Kotlin engine's results as JSON lines, one per case. How to run: see engine.test.mjs.
package me.suik.amigurumi.engine

import java.security.MessageDigest
import kotlin.random.Random

fun main(args: Array<String>) {
    val extra = args.firstOrNull()?.toInt() ?: 0
    val sizes = listOf(0.3, 1.0, 2.5, 2.54, 3.0, 4.0, 5.08, 5.7, 6.0, 7.62, 8.0, 10.0, 10.16, 12.7, 15.24, 20.0, 30.0, 100.0)
    val gauges = listOf(20.0 to 20.0, 20.0 * 10.0 / 10.16 to 20.0 * 10.0 / 10.16, 22.0 to 24.0, 28.0 to 32.0, 16.0 to 12.0, 30.0 to 18.0, 12.5 to 14.2)
    for ((s, r) in gauges) for (d in sizes) {
        emit("ball", d, 0.0, s, r); emit("circle", d, 0.0, s, r)
        for (h in listOf(0.2, 4.0, 11.3)) emit("tube", d, h, s, r)
    }
    val rnd = Random(1226)
    repeat(extra) {
        val s = rnd.nextDouble(4.0, 60.0); val r = rnd.nextDouble(4.0, 60.0)
        emit(listOf("ball", "circle", "tube")[it % 3], rnd.nextDouble(0.2, 40.0), rnd.nextDouble(0.2, 40.0), s, r)
    }
}

private fun emit(shape: String, d: Double, h: Double, s: Double, r: Double) {
    val g = Gauge(s, r)
    val p = when (shape) { "ball" -> Shapes.sphere(d, g); "circle" -> Shapes.circle(d, g); else -> Shapes.cylinder(d, h, g) }
    val text = p.lines().joinToString("\n")
    val sha = MessageDigest.getInstance("SHA-256").digest(text.toByteArray()).joinToString("") { "%02x".format(it) }.take(16)
    val counts = p.counts()
    println("""{"shape":"$shape","d":$d,"h":$h,"s":$s,"r":$r,"rounds":${counts.size},"max":${counts.max()},"total":${counts.sum()},"sha":"$sha"}""")
}
