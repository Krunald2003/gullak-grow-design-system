import 'package:flutter/material.dart';

import '../gg_tokens.dart';
import 'gg_icon.dart';

enum GgButtonVariant { primary, secondary, tertiary, link, chip, iconOnly }

enum GgButtonSize { large, medium }

enum GgButtonTone { normal, success, danger, caution }

/// Gullak Grow button. Pass `onPressed: null` for the disabled state.
/// Large primary, secondary and tertiary buttons fill the width (328 on a 360 screen).
class GgButton extends StatefulWidget {
  const GgButton({
    super.key,
    this.variant = GgButtonVariant.primary,
    this.size = GgButtonSize.large,
    this.tone = GgButtonTone.normal,
    this.label,
    this.onPressed,
    this.loading = false,
    this.selected = false,
    this.leadingIcon,
    this.trailingIcon,
    this.icon,
    this.semanticLabel,
    this.fullWidth,
    this.lang = GgLang.english,
  }) : assert(variant != GgButtonVariant.iconOnly || (icon != null && semanticLabel != null),
            'Icon-only buttons need an icon and a semanticLabel');

  final GgButtonVariant variant;
  final GgButtonSize size;
  final GgButtonTone tone;
  final String? label;
  final VoidCallback? onPressed;

  /// Shows the loader after the label and blocks taps.
  final bool loading;

  /// Chip only.
  final bool selected;
  final String? leadingIcon;
  final String? trailingIcon;

  /// Icon-only buttons: the icon to show.
  final String? icon;
  final String? semanticLabel;
  final bool? fullWidth;
  final GgLang lang;

  @override
  State<GgButton> createState() => _GgButtonState();
}

class _Colors {
  const _Colors({this.bg, this.border, required this.text, required this.icon});
  final Color? bg;
  final Color? border;
  final Color text;
  final Color icon;
}

class _GgButtonState extends State<GgButton> {
  bool _pressed = false;

  bool get _disabled => widget.onPressed == null && !widget.loading;

  T _tone<T>(T normal, T success, T danger, T caution) => switch (widget.tone) {
        GgButtonTone.normal => normal,
        GgButtonTone.success => success,
        GgButtonTone.danger => danger,
        GgButtonTone.caution => caution,
      };

  _Colors _colors() {
    final d = _disabled, p = _pressed;
    switch (widget.variant) {
      case GgButtonVariant.primary:
        return _Colors(
          bg: d ? GgComponent.buttonPrimaryBgDisabled : p ? GgComponent.buttonPrimaryBgPressed : _tone(GgComponent.buttonPrimaryBgDefault, GgComponent.buttonPrimaryBgSuccess, GgComponent.buttonPrimaryBgDanger, GgComponent.buttonPrimaryBgCaution),
          border: d ? GgComponent.buttonPrimaryBorderDisabled : p ? GgComponent.buttonPrimaryBorderPressed : _tone(GgComponent.buttonPrimaryBorderDefault, GgComponent.buttonPrimaryBorderSuccess, GgComponent.buttonPrimaryBorderDanger, GgComponent.buttonPrimaryBorderCaution),
          text: d ? GgComponent.buttonPrimaryTextDisabled : p ? GgComponent.buttonPrimaryTextPressed : _tone(GgComponent.buttonPrimaryTextDefault, GgComponent.buttonPrimaryTextSuccess, GgComponent.buttonPrimaryTextDanger, GgComponent.buttonPrimaryTextCaution),
          icon: d ? GgComponent.buttonPrimaryIconDisabled : p ? GgComponent.buttonPrimaryIconPressed : _tone(GgComponent.buttonPrimaryIconDefault, GgComponent.buttonPrimaryIconSuccess, GgComponent.buttonPrimaryIconDanger, GgComponent.buttonPrimaryIconCaution),
        );
      case GgButtonVariant.secondary:
        return _Colors(
          bg: d ? GgComponent.buttonSecondaryBgDisabled : p ? GgComponent.buttonSecondaryBgPressed : _tone(GgComponent.buttonSecondaryBgDefault, GgComponent.buttonSecondaryBgSuccess, GgComponent.buttonSecondaryBgDanger, GgComponent.buttonSecondaryBgCaution),
          border: d ? GgComponent.buttonSecondaryBorderDisabled : p ? GgComponent.buttonSecondaryBorderPressed : _tone(GgComponent.buttonSecondaryBorderDefault, GgComponent.buttonSecondaryBorderSuccess, GgComponent.buttonSecondaryBorderDanger, GgComponent.buttonSecondaryBorderCaution),
          text: d ? GgComponent.buttonSecondaryTextDisabled : p ? GgComponent.buttonSecondaryTextPressed : _tone(GgComponent.buttonSecondaryTextDefault, GgComponent.buttonSecondaryTextSuccess, GgComponent.buttonSecondaryTextDanger, GgComponent.buttonSecondaryTextCaution),
          icon: d ? GgComponent.buttonSecondaryIconDisabled : p ? GgComponent.buttonSecondaryIconPressed : _tone(GgComponent.buttonSecondaryIconDefault, GgComponent.buttonSecondaryIconSuccess, GgComponent.buttonSecondaryIconDanger, GgComponent.buttonSecondaryIconCaution),
        );
      case GgButtonVariant.tertiary:
        return _Colors(
          bg: p && !d ? GgComponent.buttonTertiaryBgPressed : null,
          text: d ? GgComponent.buttonTertiaryTextDisabled : p ? GgComponent.buttonTertiaryTextPressed : _tone(GgComponent.buttonTertiaryTextDefault, GgComponent.buttonTertiaryTextSuccess, GgComponent.buttonTertiaryTextDanger, GgComponent.buttonTertiaryTextCaution),
          icon: d ? GgComponent.buttonTertiaryIconDisabled : p ? GgComponent.buttonTertiaryIconPressed : _tone(GgComponent.buttonTertiaryIconDefault, GgComponent.buttonTertiaryIconSuccess, GgComponent.buttonTertiaryIconDanger, GgComponent.buttonTertiaryIconCaution),
        );
      case GgButtonVariant.iconOnly:
        final icon = d ? GgComponent.buttonIconOnlyIconDisabled : p ? GgComponent.buttonIconOnlyIconPressed : _tone(GgComponent.buttonIconOnlyIconDefault, GgComponent.buttonIconOnlyIconSuccess, GgComponent.buttonIconOnlyIconDanger, GgComponent.buttonIconOnlyIconCaution);
        return _Colors(
          bg: d ? GgComponent.buttonIconOnlyBgDisabled : p ? GgComponent.buttonIconOnlyBgPressed : _tone(GgComponent.buttonIconOnlyBgDefault, GgComponent.buttonIconOnlyBgSuccess, GgComponent.buttonIconOnlyBgDanger, GgComponent.buttonIconOnlyBgCaution),
          border: d ? GgComponent.buttonIconOnlyBorderDisabled : p ? GgComponent.buttonIconOnlyBorderPressed : _tone(GgComponent.buttonIconOnlyBorderDefault, GgComponent.buttonIconOnlyBorderSuccess, GgComponent.buttonIconOnlyBorderDanger, GgComponent.buttonIconOnlyBorderCaution),
          text: icon,
          icon: icon,
        );
      case GgButtonVariant.link:
        return _Colors(
          text: d ? GgComponent.buttonLinkTextDisabled : p ? GgComponent.buttonLinkTextPressed : GgComponent.buttonLinkTextDefault,
          icon: d ? GgComponent.buttonLinkIconDisabled : p ? GgComponent.buttonLinkIconPressed : GgComponent.buttonLinkIconDefault,
        );
      case GgButtonVariant.chip:
        final s = widget.selected;
        return _Colors(
          bg: d ? GgComponent.buttonChipBgDisabled : s ? GgComponent.buttonChipBgSelected : GgComponent.buttonChipBgNotSelected,
          border: d ? GgComponent.buttonChipBorderDisabled : s ? GgComponent.buttonChipBorderSelected : GgComponent.buttonChipBorderNotSelected,
          text: d ? GgComponent.buttonChipTextDisabled : s ? GgComponent.buttonChipTextSelected : GgComponent.buttonChipTextNotSelected,
          icon: d ? GgComponent.buttonChipIconDisabled : s ? GgComponent.buttonChipIconSelected : GgComponent.buttonChipIconNotSelected,
        );
    }
  }

  @override
  Widget build(BuildContext context) {
    final v = widget.variant;
    final large = widget.size == GgButtonSize.large;
    final c = _colors();
    final iconOnly = v == GgButtonVariant.iconOnly;
    final chip = v == GgButtonVariant.chip;
    final height = iconOnly || chip ? (large ? 48.0 : 40.0) : (large ? 52.0 : 44.0);
    final full = widget.fullWidth ?? (large && (v == GgButtonVariant.primary || v == GgButtonVariant.secondary || v == GgButtonVariant.tertiary));
    final radius = iconOnly ? GgComponent.buttonIconOnlyRadius : chip ? GgComponent.buttonChipRadius : GgComponent.buttonRadius;
    final padX = iconOnly || v == GgButtonVariant.link ? 0.0 : chip && large ? GgComponent.buttonChipPaddingX : large ? GgComponent.buttonPaddingX : GgComponent.buttonMediumPaddingX;
    final textStyle = (chip ? GgTextStyles.bodyB16Med(widget.lang) : GgTextStyles.bodyB16Semi(widget.lang)).copyWith(color: c.text);

    final Widget content = iconOnly
        ? GgIcon(widget.icon!, size: 24, color: c.icon)
        : Row(mainAxisSize: MainAxisSize.min, children: [
            if (widget.leadingIcon != null) ...[GgIcon(widget.leadingIcon!, size: 20, color: c.icon), const SizedBox(width: GgComponent.buttonGap)],
            if (widget.label != null) Flexible(child: Text(widget.label!, style: textStyle, overflow: TextOverflow.ellipsis)),
            if (widget.trailingIcon != null && !widget.loading) ...[const SizedBox(width: GgComponent.buttonGap), GgIcon(widget.trailingIcon!, size: 20, color: c.icon)],
            if (widget.loading) ...[
              const SizedBox(width: GgComponent.buttonGap),
              SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: c.icon)),
            ],
          ]);

    final enabled = widget.onPressed != null && !widget.loading;
    return Semantics(
      button: true,
      enabled: enabled,
      selected: chip ? widget.selected : null,
      label: widget.semanticLabel,
      child: GestureDetector(
        onTapDown: enabled ? (_) => setState(() => _pressed = true) : null,
        onTapUp: enabled ? (_) => setState(() => _pressed = false) : null,
        onTapCancel: enabled ? () => setState(() => _pressed = false) : null,
        onTap: enabled ? widget.onPressed : null,
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 120),
          height: height,
          width: iconOnly ? height : (full ? double.infinity : null),
          padding: EdgeInsets.symmetric(horizontal: padX),
          alignment: Alignment.center,
          decoration: BoxDecoration(
            color: c.bg,
            borderRadius: BorderRadius.circular(radius),
            border: c.border == null ? null : Border.all(color: c.border!, width: GgComponent.buttonBorderWidth),
          ),
          child: content,
        ),
      ),
    );
  }
}
