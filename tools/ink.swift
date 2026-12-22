// README 잉크 견본. 사용: swift tools/ink.swift <잉크 폰트 폴더> docs/ink.png
import AppKit
import CoreText
let args = CommandLine.arguments
let rows: [(String, String, [String])] = [
    ("설정 없이", "OrotSebeol-SerifInk", []), ("ss01 번짐", "OrotSebeol-SerifInk", ["ss01"]),
    ("ss02 덜 찍힘", "OrotSebeol-SerifInk", ["ss02"]), ("ss04 활자 흔들림", "OrotSebeol-SerifInk", ["ss04"]),
    ("오롯네벌 고딕 볼드, ss04", "OrotNebeol-SansInk-Bold", ["ss04"])]
let W = 1600, B = 215, H = B * rows.count + 40
let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: W, pixelsHigh: H, bitsPerSample: 8, samplesPerPixel: 4,
                           hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
let g = NSGraphicsContext(bitmapImageRep: rep)!
NSGraphicsContext.current = g
NSColor(red: 0.957, green: 0.957, blue: 0.941, alpha: 1).setFill()
NSRect(x: 0, y: 0, width: W, height: H).fill()
func draw(_ s: String, _ f: CTFont, _ top: Double, _ c: NSColor) {
    g.cgContext.textPosition = CGPoint(x: 80, y: Double(H) - top)
    CTLineDraw(CTLineCreateWithAttributedString(NSAttributedString(string: s, attributes: [.font: f, .foregroundColor: c])), g.cgContext)
}
for (i, (name, file, tags)) in rows.enumerated() {
    let url = URL(fileURLWithPath: "\(args[1])/\(file).ttf") as CFURL
    let set = tags.map { [kCTFontOpenTypeFeatureTag: $0, kCTFontOpenTypeFeatureValue: 1] as [CFString: Any] }
    let d = CTFontDescriptorCreateCopyWithAttributes((CTFontManagerCreateFontDescriptorsFromURL(url) as! [CTFontDescriptor])[0],
                                                     [kCTFontFeatureSettingsAttribute: set] as CFDictionary)
    let y = Double(i * B)
    draw(name, CTFontCreateWithName("AppleSDGothicNeo-Regular" as CFString, 24, nil), y + 60, NSColor(white: 0.45, alpha: 1))
    draw("하하하하 까치가 떡을 읽었다 Orot 26", CTFontCreateWithFontDescriptor(d, 112, nil), y + 165, .black)
}
try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[2]))
