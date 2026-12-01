import AppKit
// Usage: swift icons.swift <outdir>
let out = CommandLine.arguments[1]
func save(_ size: Int, _ name: String, toolbar: Bool) {
    let s = CGFloat(size)
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: size, pixelsHigh: size, bitsPerSample: 8,
        samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    if toolbar {
        // Monochrome template-style glyph: outlined screen + filled mini window.
        NSColor.black.setStroke(); NSColor.black.setFill()
        let lw = max(1, s * 0.08)
        let outer = NSBezierPath(roundedRect: NSRect(x: s*0.08, y: s*0.18, width: s*0.84, height: s*0.64).insetBy(dx: lw/2, dy: lw/2), xRadius: s*0.1, yRadius: s*0.1)
        outer.lineWidth = lw; outer.stroke()
        NSBezierPath(roundedRect: NSRect(x: s*0.48, y: s*0.28, width: s*0.34, height: s*0.24), xRadius: s*0.05, yRadius: s*0.05).fill()
    } else {
        let bg = NSBezierPath(roundedRect: NSRect(x: 0, y: 0, width: s, height: s), xRadius: s*0.22, yRadius: s*0.22)
        NSGradient(starting: NSColor(red: 0.20, green: 0.55, blue: 1.0, alpha: 1), ending: NSColor(red: 0.42, green: 0.25, blue: 0.95, alpha: 1))!.draw(in: bg, angle: -60)
        NSColor(white: 1, alpha: 0.95).setStroke()
        let outer = NSBezierPath(roundedRect: NSRect(x: s*0.18, y: s*0.27, width: s*0.64, height: s*0.46), xRadius: s*0.06, yRadius: s*0.06)
        outer.lineWidth = s*0.05; outer.stroke()
        NSColor.white.setFill()
        NSBezierPath(roundedRect: NSRect(x: s*0.47, y: s*0.34, width: s*0.28, height: s*0.19), xRadius: s*0.035, yRadius: s*0.035).fill()
    }
    NSGraphicsContext.current = nil
    try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "\(out)/\(name).png"))
}
for n in [48, 96, 128, 256, 512, 1024] { save(n, "icon-\(n)", toolbar: false) }
for n in [16, 19, 32, 38] { save(n, "toolbar-\(n)", toolbar: true) }
