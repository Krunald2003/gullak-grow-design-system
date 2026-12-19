import 'package:flutter/widgets.dart';
import 'package:flutter_svg/flutter_svg.dart';

import '../gg_tokens.dart';

enum GgLogoType { normal, mascot }

enum GgLogoSize { large, medium, small }

/// Gullak Grow logo. normal = mark + wordmark, mascot = mark only. Heights 80 / 56 / 40.
class GgLogo extends StatelessWidget {
  const GgLogo({super.key, this.type = GgLogoType.normal, this.size = GgLogoSize.large, this.brandBackground = false});
  final GgLogoType type;
  final GgLogoSize size;

  /// Adds the light green tile (component/logo/bg/brand).
  final bool brandBackground;

  @override
  Widget build(BuildContext context) {
    final h = switch (size) { GgLogoSize.large => 80.0, GgLogoSize.medium => 56.0, GgLogoSize.small => 40.0 };
    final w = type == GgLogoType.normal ? h * 224 / 80 : h;
    final logo = SvgPicture.asset(
      type == GgLogoType.normal ? 'assets/logo.svg' : 'assets/logo-mascot.svg',
      package: 'gullak_grow_ds',
      width: w,
      height: h,
      semanticsLabel: 'Gullak Grow',
    );
    if (!brandBackground) return logo;
    return DecoratedBox(
      decoration: BoxDecoration(color: GgComponent.logoBgBrand, borderRadius: BorderRadius.circular(GgComponent.logoRadius)),
      child: logo,
    );
  }
}
