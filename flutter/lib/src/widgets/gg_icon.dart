import 'package:flutter/widgets.dart';
import 'package:flutter_svg/flutter_svg.dart';

import '../gg_icons.dart';
import '../gg_tokens.dart';

/// One of the 61 Gullak Grow icons. Pass the icon name, e.g. `GgIcon('search')`.
/// Colour defaults to [GgComponent.iconColor]; pass the component's icon token instead.
class GgIcon extends StatelessWidget {
  const GgIcon(this.name, {super.key, this.size = 24, this.color, this.semanticLabel});

  final String name;
  final double size;
  final Color? color;

  /// Give a label only when the icon carries meaning on its own.
  final String? semanticLabel;

  @override
  Widget build(BuildContext context) {
    final svg = GgIcons.all[name];
    assert(svg != null, 'Unknown Gullak Grow icon "$name"');
    return SvgPicture.string(
      svg ?? '<svg viewBox="0 0 24 24"/>',
      width: size,
      height: size,
      colorFilter: ColorFilter.mode(color ?? GgComponent.iconColor, BlendMode.srcIn),
      semanticsLabel: semanticLabel,
      excludeFromSemantics: semanticLabel == null,
    );
  }
}
