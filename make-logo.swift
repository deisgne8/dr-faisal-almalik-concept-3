import Foundation
import CoreGraphics
import ImageIO

let input = URL(fileURLWithPath: "logo-fa-high-quality.png")
let output = URL(fileURLWithPath: "logo-fa-transparent.png")
guard let source = CGImageSourceCreateWithURL(input as CFURL, nil),
      let image = CGImageSourceCreateImageAtIndex(source, 0, nil) else { exit(1) }

let width = image.width
let height = image.height
let colorSpace = CGColorSpaceCreateDeviceRGB()
var pixels = [UInt8](repeating: 0, count: width * height * 4)
guard let context = CGContext(data: &pixels, width: width, height: height, bitsPerComponent: 8,
                              bytesPerRow: width * 4, space: colorSpace,
                              bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { exit(1) }
context.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))

for index in stride(from: 0, to: pixels.count, by: 4) {
    let maximum = max(pixels[index], pixels[index + 1], pixels[index + 2])
    if maximum < 42 {
        pixels[index + 3] = 0
    } else if maximum < 92 {
        pixels[index + 3] = UInt8((Int(maximum) - 42) * 255 / 50)
    }
}

guard let outputImage = context.makeImage(),
      let destination = CGImageDestinationCreateWithURL(output as CFURL, "public.png" as CFString, 1, nil) else { exit(1) }
CGImageDestinationAddImage(destination, outputImage, nil)
CGImageDestinationFinalize(destination)
