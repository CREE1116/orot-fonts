// README 견본. 사용: swift tools/specimen.swift docs/specimen.png
import AppKit
import CoreText
let W = 1600, H = 1800
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: W, pixelsHigh: H, bitsPerSample: 8, samplesPerPixel: 4,
                           hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
let g = NSGraphicsContext(bitmapImageRep: rep)!
NSGraphicsContext.current = g
NSColor(red: 0.957, green: 0.957, blue: 0.941, alpha: 1).setFill()
NSRect(x: 0, y: 0, width: W, height: H).fill()
func font(_ file: String, _ size: Double) -> CTFont {
    let sets = file.hasPrefix("OrotSebeol") ? "OrotSebeol" : "OrotNebeol"
    let url = URL(fileURLWithPath: "fonts/\(sets)/\(file).ttf") as CFURL
    return CTFontCreateWithFontDescriptor((CTFontManagerCreateFontDescriptorsFromURL(url) as! [CTFontDescriptor])[0], size, nil)
}
func draw(_ s: String, _ f: CTFont, _ x: Double, _ top: Double, _ c: NSColor = .black) {
    g.cgContext.textPosition = CGPoint(x: x, y: Double(H) - top)
    CTLineDraw(CTLineCreateWithAttributedString(NSAttributedString(string: s, attributes: [.font: f, .foregroundColor: c])), g.cgContext)
}
let label = CTFontCreateWithName("AppleSDGothicNeo-Regular" as CFString, 24, nil), gray = NSColor(white: 0.45, alpha: 1)
for (i, (id, ko)) in [("OrotSebeol", "오롯세벌"), ("OrotNebeol", "오롯네벌")].enumerated() {
    let x = 80.0 + Double(i) * 760
    draw(ko, font("\(id)-Serif", 110), x, 170)
    var y = 270.0
    for (face, name) in [("Serif", "명조"), ("Slab", "슬래브"), ("Song", "송명"), ("Sans", "고딕")] {
        draw(name, label, x, y, gray)
        draw("종이가 한 칸 움직이고", font("\(id)-\(face)", 96), x, y + 100)
        draw("밝은 꽃을 찍었다 26", font("\(id)-\(face)", 96), x, y + 205)
        y += 290
    }
    y += 30
    for (style, name) in [("-Bold", "볼드"), ("-Italic", "기울임"), ("-BoldItalic", "둘 다")] {
        draw(name, label, x, y, gray)
        draw("까치가 떡을 읽는다", font("\(id)-Serif\(style)", 80), x + 150, y + 10)
        y += 110
    }
}
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
