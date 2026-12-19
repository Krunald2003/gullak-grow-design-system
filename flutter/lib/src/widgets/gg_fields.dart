import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../gg_tokens.dart';
import 'gg_icon.dart';

/// Token set for one input-box kind. Each kind has its own `component/input-box-<kind>/*` tokens.
class _FieldTokens {
  const _FieldTokens({
    required this.bg, required this.bgDisabled, required this.border, required this.borderFocused,
    required this.borderError, required this.borderDisabled, required this.borderWidth, required this.fieldGap,
    required this.padX, required this.padY, required this.radius, required this.label, required this.labelDisabled,
    required this.gap, required this.value, required this.placeholder, required this.valueDisabled,
    required this.helper, required this.helperError, required this.icon, required this.iconError, required this.iconDisabled,
  });
  final Color bg, bgDisabled, border, borderFocused, borderError, borderDisabled;
  final double borderWidth, fieldGap, padX, padY, radius, gap;
  final Color label, labelDisabled, value, placeholder, valueDisabled, helper, helperError, icon, iconError, iconDisabled;
}

const _text = _FieldTokens(
  bg: GgComponent.inputBoxTextFieldBgDefault, bgDisabled: GgComponent.inputBoxTextFieldBgDisabled,
  border: GgComponent.inputBoxTextFieldBorderDefault, borderFocused: GgComponent.inputBoxTextFieldBorderFocused,
  borderError: GgComponent.inputBoxTextFieldBorderError, borderDisabled: GgComponent.inputBoxTextFieldBorderDisabled,
  borderWidth: GgComponent.inputBoxTextFieldBorderWidth, fieldGap: GgComponent.inputBoxTextFieldGap,
  padX: GgComponent.inputBoxTextFieldPaddingX, padY: GgComponent.inputBoxTextFieldPaddingY, radius: GgComponent.inputBoxTextFieldRadius,
  label: GgComponent.inputBoxTextLabelText, labelDisabled: GgComponent.inputBoxTextLabelDisabled, gap: GgComponent.inputBoxTextGap,
  value: GgComponent.inputBoxTextValueText, placeholder: GgComponent.inputBoxTextValuePlaceholder, valueDisabled: GgComponent.inputBoxTextValueDisabled,
  helper: GgComponent.inputBoxTextHelperText, helperError: GgComponent.inputBoxTextHelperError,
  icon: GgComponent.inputBoxTextIconDefault, iconError: GgComponent.inputBoxTextIconError, iconDisabled: GgComponent.inputBoxTextIconDisabled,
);
const _masked = _FieldTokens(
  bg: GgComponent.inputBoxMaskedFieldBgDefault, bgDisabled: GgComponent.inputBoxMaskedFieldBgDisabled,
  border: GgComponent.inputBoxMaskedFieldBorderDefault, borderFocused: GgComponent.inputBoxMaskedFieldBorderFocused,
  borderError: GgComponent.inputBoxMaskedFieldBorderError, borderDisabled: GgComponent.inputBoxMaskedFieldBorderDisabled,
  borderWidth: GgComponent.inputBoxMaskedFieldBorderWidth, fieldGap: GgComponent.inputBoxMaskedFieldGap,
  padX: GgComponent.inputBoxMaskedFieldPaddingX, padY: GgComponent.inputBoxMaskedFieldPaddingY, radius: GgComponent.inputBoxMaskedFieldRadius,
  label: GgComponent.inputBoxMaskedLabelText, labelDisabled: GgComponent.inputBoxMaskedLabelDisabled, gap: GgComponent.inputBoxMaskedGap,
  value: GgComponent.inputBoxMaskedValueText, placeholder: GgComponent.inputBoxMaskedValuePlaceholder, valueDisabled: GgComponent.inputBoxMaskedValueDisabled,
  helper: GgComponent.inputBoxMaskedHelperText, helperError: GgComponent.inputBoxMaskedHelperError,
  icon: GgComponent.inputBoxMaskedIconDefault, iconError: GgComponent.inputBoxMaskedIconError, iconDisabled: GgComponent.inputBoxMaskedIconDisabled,
);
const _date = _FieldTokens(
  bg: GgComponent.inputBoxDateFieldBgDefault, bgDisabled: GgComponent.inputBoxDateFieldBgDisabled,
  border: GgComponent.inputBoxDateFieldBorderDefault, borderFocused: GgComponent.inputBoxDateFieldBorderFocused,
  borderError: GgComponent.inputBoxDateFieldBorderError, borderDisabled: GgComponent.inputBoxDateFieldBorderDisabled,
  borderWidth: GgComponent.inputBoxDateFieldBorderWidth, fieldGap: GgComponent.inputBoxDateFieldGap,
  padX: GgComponent.inputBoxDateFieldPaddingX, padY: GgComponent.inputBoxDateFieldPaddingY, radius: GgComponent.inputBoxDateFieldRadius,
  label: GgComponent.inputBoxDateLabelText, labelDisabled: GgComponent.inputBoxDateLabelDisabled, gap: GgComponent.inputBoxDateGap,
  value: GgComponent.inputBoxDateValueText, placeholder: GgComponent.inputBoxDateValuePlaceholder, valueDisabled: GgComponent.inputBoxDateValueDisabled,
  helper: GgComponent.inputBoxDateHelperText, helperError: GgComponent.inputBoxDateHelperError,
  icon: GgComponent.inputBoxDateIconDefault, iconError: GgComponent.inputBoxDateIconError, iconDisabled: GgComponent.inputBoxDateIconDisabled,
);
const _dropdown = _FieldTokens(
  bg: GgComponent.inputBoxDropdownFieldBgDefault, bgDisabled: GgComponent.inputBoxDropdownFieldBgDisabled,
  border: GgComponent.inputBoxDropdownFieldBorderDefault, borderFocused: GgComponent.inputBoxDropdownFieldBorderFocused,
  borderError: GgComponent.inputBoxDropdownFieldBorderError, borderDisabled: GgComponent.inputBoxDropdownFieldBorderDisabled,
  borderWidth: GgComponent.inputBoxDropdownFieldBorderWidth, fieldGap: GgComponent.inputBoxDropdownFieldGap,
  padX: GgComponent.inputBoxDropdownFieldPaddingX, padY: GgComponent.inputBoxDropdownFieldPaddingY, radius: GgComponent.inputBoxDropdownFieldRadius,
  label: GgComponent.inputBoxDropdownLabelText, labelDisabled: GgComponent.inputBoxDropdownLabelDisabled, gap: GgComponent.inputBoxDropdownGap,
  value: GgComponent.inputBoxDropdownValueText, placeholder: GgComponent.inputBoxDropdownValuePlaceholder, valueDisabled: GgComponent.inputBoxDropdownValueDisabled,
  helper: GgComponent.inputBoxDropdownHelperText, helperError: GgComponent.inputBoxDropdownHelperError,
  icon: GgComponent.inputBoxDropdownIconDefault, iconError: GgComponent.inputBoxDropdownIconError, iconDisabled: GgComponent.inputBoxDropdownIconDisabled,
);

/// Shared label + bordered field + helper line used by every input-box kind.
class _FieldShell extends StatelessWidget {
  const _FieldShell({required this.t, required this.focused, required this.child, this.label, this.helperText, this.error, this.disabled = false, this.leadingIcon, this.trailing, this.onTap, this.lang = GgLang.english});

  final _FieldTokens t;
  final bool focused;
  final Widget child;
  final String? label, helperText, error, leadingIcon;
  final bool disabled;
  final Widget? trailing;
  final VoidCallback? onTap;
  final GgLang lang;

  @override
  Widget build(BuildContext context) {
    final border = disabled ? t.borderDisabled : error != null ? t.borderError : focused ? t.borderFocused : t.border;
    final iconColor = disabled ? t.iconDisabled : error != null ? t.iconError : t.icon;
    final helper = error ?? helperText;
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, children: [
      if (label != null) ...[
        Text(label!, style: GgTextStyles.captionC14Med(lang).copyWith(color: disabled ? t.labelDisabled : t.label)),
        SizedBox(height: t.gap),
      ],
      GestureDetector(
        onTap: disabled ? null : onTap,
        child: Container(
          constraints: const BoxConstraints(minHeight: 52),
          padding: EdgeInsets.symmetric(horizontal: t.padX, vertical: t.padY),
          decoration: BoxDecoration(
            color: disabled ? t.bgDisabled : t.bg,
            borderRadius: BorderRadius.circular(t.radius),
            border: Border.all(color: border, width: t.borderWidth),
          ),
          child: Row(children: [
            if (leadingIcon != null) ...[GgIcon(leadingIcon!, size: 20, color: iconColor), SizedBox(width: t.fieldGap)],
            Expanded(child: child),
            if (trailing != null) ...[SizedBox(width: t.fieldGap), IconTheme(data: IconThemeData(color: iconColor), child: trailing!)],
          ]),
        ),
      ),
      if (helper != null) ...[
        SizedBox(height: t.gap),
        Text(helper, style: GgTextStyles.captionC14Reg(lang).copyWith(color: error != null ? t.helperError : t.helper)),
      ],
    ]);
  }
}

InputDecoration _bare(String? hint, TextStyle style) =>
    InputDecoration.collapsed(hintText: hint, hintStyle: style).copyWith(isDense: true);

/// input-box-text: plain one-line text (name, PAN, email).
class GgInputBoxText extends StatefulWidget {
  const GgInputBoxText({super.key, this.label, this.hint, this.helperText, this.error, this.enabled = true, this.leadingIcon, this.trailingIcon, this.controller, this.onChanged, this.keyboardType, this.inputFormatters, this.lang = GgLang.english});
  final String? label, hint, helperText, error, leadingIcon, trailingIcon;
  final bool enabled;
  final TextEditingController? controller;
  final ValueChanged<String>? onChanged;
  final TextInputType? keyboardType;
  final List<TextInputFormatter>? inputFormatters;
  final GgLang lang;
  @override
  State<GgInputBoxText> createState() => _GgInputBoxTextState();
}

class _GgInputBoxTextState extends State<GgInputBoxText> {
  final _focus = FocusNode();
  @override
  void initState() {
    super.initState();
    _focus.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    const t = _text;
    final style = GgTextStyles.bodyB16Reg(widget.lang);
    return _FieldShell(
      t: t, focused: _focus.hasFocus, label: widget.label, helperText: widget.helperText, error: widget.error,
      disabled: !widget.enabled, leadingIcon: widget.leadingIcon, lang: widget.lang,
      trailing: widget.trailingIcon == null ? null : GgIcon(widget.trailingIcon!, size: 20, color: widget.enabled ? t.icon : t.iconDisabled),
      child: TextField(
        controller: widget.controller, focusNode: _focus, enabled: widget.enabled, onChanged: widget.onChanged,
        keyboardType: widget.keyboardType, inputFormatters: widget.inputFormatters, cursorColor: GgComponent.inputBoxTextCaret,
        style: style.copyWith(color: widget.enabled ? t.value : t.valueDisabled),
        decoration: _bare(widget.hint, style.copyWith(color: t.placeholder)),
      ),
    );
  }
}

/// input-box-masked: secret value (Aadhaar, OTP, account number) with a show / hide eye.
class GgInputBoxMasked extends StatefulWidget {
  const GgInputBoxMasked({super.key, this.label, this.hint, this.helperText, this.error, this.enabled = true, this.leadingIcon, this.controller, this.onChanged, this.keyboardType, this.lang = GgLang.english});
  final String? label, hint, helperText, error, leadingIcon;
  final bool enabled;
  final TextEditingController? controller;
  final ValueChanged<String>? onChanged;
  final TextInputType? keyboardType;
  final GgLang lang;
  @override
  State<GgInputBoxMasked> createState() => _GgInputBoxMaskedState();
}

class _GgInputBoxMaskedState extends State<GgInputBoxMasked> {
  final _focus = FocusNode();
  bool _shown = false;
  @override
  void initState() {
    super.initState();
    _focus.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    const t = _masked;
    final style = GgTextStyles.bodyB16Reg(widget.lang);
    return _FieldShell(
      t: t, focused: _focus.hasFocus, label: widget.label, helperText: widget.helperText, error: widget.error,
      disabled: !widget.enabled, leadingIcon: widget.leadingIcon, lang: widget.lang,
      trailing: Semantics(
        button: true,
        label: _shown ? 'Hide' : 'Show',
        child: GestureDetector(
          onTap: widget.enabled ? () => setState(() => _shown = !_shown) : null,
          child: GgIcon(_shown ? 'eye-off' : 'eye', size: 20, color: widget.enabled ? t.icon : t.iconDisabled),
        ),
      ),
      child: TextField(
        controller: widget.controller, focusNode: _focus, enabled: widget.enabled, onChanged: widget.onChanged,
        obscureText: !_shown, keyboardType: widget.keyboardType, cursorColor: GgComponent.inputBoxMaskedCaret,
        style: style.copyWith(color: widget.enabled ? t.value : t.valueDisabled),
        decoration: _bare(widget.hint, style.copyWith(color: t.placeholder)),
      ),
    );
  }
}

/// input-box-date: opens the platform date picker; shows DD/MM/YYYY.
class GgInputBoxDate extends StatelessWidget {
  const GgInputBoxDate({super.key, this.label, this.hint = 'DD/MM/YYYY', this.helperText, this.error, this.enabled = true, this.value, required this.onChanged, this.firstDate, this.lastDate, this.lang = GgLang.english});
  final String? label, hint, helperText, error;
  final bool enabled;
  final DateTime? value;
  final ValueChanged<DateTime> onChanged;
  final DateTime? firstDate, lastDate;
  final GgLang lang;

  String _fmt(DateTime d) => '${d.day.toString().padLeft(2, '0')}/${d.month.toString().padLeft(2, '0')}/${d.year}';

  @override
  Widget build(BuildContext context) {
    const t = _date;
    final style = GgTextStyles.bodyB16Reg(lang);
    return _FieldShell(
      t: t, focused: false, label: label, helperText: helperText, error: error, disabled: !enabled, lang: lang,
      trailing: GgIcon('calendar', size: 20, color: enabled ? t.icon : t.iconDisabled),
      onTap: () async {
        final now = DateTime.now();
        final picked = await showDatePicker(
          context: context,
          initialDate: value ?? DateTime(now.year - 25),
          firstDate: firstDate ?? DateTime(1900),
          lastDate: lastDate ?? now,
        );
        if (picked != null) onChanged(picked);
      },
      child: Text(
        value == null ? hint ?? '' : _fmt(value!),
        style: style.copyWith(color: !enabled ? t.valueDisabled : value == null ? t.placeholder : t.value),
      ),
    );
  }
}

/// input-box-dropdown: pick one option from a short list.
class GgInputBoxDropdown<T> extends StatelessWidget {
  const GgInputBoxDropdown({super.key, this.label, this.hint = 'Select', this.helperText, this.error, this.enabled = true, required this.options, this.value, required this.onChanged, this.lang = GgLang.english});
  final String? label, hint, helperText, error;
  final bool enabled;
  final Map<T, String> options;
  final T? value;
  final ValueChanged<T?> onChanged;
  final GgLang lang;

  @override
  Widget build(BuildContext context) {
    const t = _dropdown;
    final style = GgTextStyles.bodyB16Reg(lang);
    return _FieldShell(
      t: t, focused: false, label: label, helperText: helperText, error: error, disabled: !enabled, lang: lang,
      child: DropdownButtonHideUnderline(
        child: DropdownButton<T>(
          value: value,
          isExpanded: true,
          isDense: true,
          hint: Text(hint ?? '', style: style.copyWith(color: t.placeholder)),
          icon: GgIcon('chevron-down', size: 20, color: enabled ? t.icon : t.iconDisabled),
          style: style.copyWith(color: t.value),
          onChanged: enabled ? onChanged : null,
          items: [for (final e in options.entries) DropdownMenuItem(value: e.key, child: Text(e.value))],
        ),
      ),
    );
  }
}

/// mobile-input: +91 prefix and a 10-digit Indian mobile number, shown as "98765 43210".
class GgMobileInput extends StatefulWidget {
  const GgMobileInput({super.key, this.label = 'Mobile number', this.hint = 'Enter mobile number', this.error, this.success, this.enabled = true, this.controller, this.onChanged, this.lang = GgLang.english});
  final String label, hint;
  final String? error, success;
  final bool enabled;
  final TextEditingController? controller;

  /// Receives the 10 digits without the space.
  final ValueChanged<String>? onChanged;
  final GgLang lang;
  @override
  State<GgMobileInput> createState() => _GgMobileInputState();
}

class _MobileFormatter extends TextInputFormatter {
  @override
  TextEditingValue formatEditUpdate(TextEditingValue oldValue, TextEditingValue newValue) {
    final digits = newValue.text.replaceAll(RegExp(r'\D'), '');
    final d = digits.length > 10 ? digits.substring(0, 10) : digits;
    final text = d.length > 5 ? '${d.substring(0, 5)} ${d.substring(5)}' : d;
    return TextEditingValue(text: text, selection: TextSelection.collapsed(offset: text.length));
  }
}

class _GgMobileInputState extends State<GgMobileInput> {
  final _focus = FocusNode();
  @override
  void initState() {
    super.initState();
    _focus.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _focus.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final e = widget.error != null, s = widget.success != null, on = widget.enabled;
    final border = e
        ? GgComponent.mobileInputFieldColorBorderError
        : s
            ? GgComponent.mobileInputFieldColorBorderSuccess
            : _focus.hasFocus
                ? GgComponent.mobileInputFieldColorBorderFocused
                : GgComponent.mobileInputFieldColorBorderDefault;
    final valueColor = !on ? GgComponent.mobileInputInfieldTextDisabled : e ? GgComponent.mobileInputInfieldTextError : s ? GgComponent.mobileInputInfieldTextSuccess : GgComponent.mobileInputInfieldTextValue;
    final t18 = GgTextStyles.titleT18Reg(widget.lang);
    final helper = widget.error ?? widget.success;
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, children: [
      // No visible label in Figma: the screen title asks for the number. Screen readers get it here.
      Semantics(label: '${widget.label}, India +91', textField: true, child: Container(
        height: 52,
        padding: const EdgeInsets.symmetric(horizontal: GgComponent.mobileInputFieldColorPaddingX, vertical: GgComponent.mobileInputFieldColorPaddingY),
        decoration: BoxDecoration(
          color: on ? GgComponent.mobileInputFieldColorBgDefault : GgComponent.mobileInputFieldColorBgDisabled,
          borderRadius: BorderRadius.circular(GgComponent.mobileInputFieldColorRadius),
          border: Border.all(color: border, width: GgComponent.mobileInputFieldColorBorderWidthDefault),
        ),
        child: Row(children: [
          Text('+91', style: t18.copyWith(color: on ? GgComponent.mobileInputInfieldTextPrefix : GgComponent.mobileInputInfieldTextDisabled)),
          const SizedBox(width: GgComponent.mobileInputFieldColorGap),
          Container(width: 1, height: 24, color: GgComponent.mobileInputDivider),
          const SizedBox(width: GgComponent.mobileInputFieldColorGap),
          Expanded(
            child: TextField(
              controller: widget.controller, focusNode: _focus, enabled: on,
              keyboardType: TextInputType.phone, inputFormatters: [_MobileFormatter()],
              cursorColor: GgComponent.mobileInputCaret, style: t18.copyWith(color: valueColor),
              decoration: _bare(widget.hint, t18.copyWith(color: GgComponent.mobileInputInfieldTextPlaceholder)),
              onChanged: (v) => widget.onChanged?.call(v.replaceAll(' ', '')),
            ),
          ),
        ]),
      )),
      if (helper != null) ...[
        const SizedBox(height: GgComponent.mobileInputHelperTextGap),
        Row(children: [
          GgIcon(e ? 'alert-circle' : 'success', size: 16, color: e ? GgComponent.mobileInputIconError : GgComponent.mobileInputIconSuccess),
          const SizedBox(width: GgComponent.mobileInputHelperTextGap),
          Expanded(child: Text(helper, style: GgTextStyles.captionC14Reg(widget.lang).copyWith(color: e ? GgComponent.mobileInputHelperTextError : GgComponent.mobileInputHelperTextSuccess))),
        ]),
      ],
    ]);
  }
}

/// search-bar: Home search entry. Tapping opens the search screen; typing happens there.
class GgSearchBar extends StatelessWidget {
  const GgSearchBar({super.key, this.placeholder = 'Search funds, e.g. index fund', required this.onTap, this.lang = GgLang.english});
  final String placeholder;
  final VoidCallback onTap;
  final GgLang lang;

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      label: placeholder,
      excludeSemantics: true,
      child: GestureDetector(
        onTap: onTap,
        child: Container(
          height: 48,
          padding: const EdgeInsets.symmetric(horizontal: GgComponent.searchBarPaddingX),
          decoration: BoxDecoration(
            color: GgComponent.searchBarBg,
            borderRadius: BorderRadius.circular(GgComponent.searchBarRadius),
            border: Border.all(color: GgComponent.searchBarBorder, width: 1),
          ),
          child: Row(children: [
            const GgIcon('search', size: 20, color: GgComponent.searchBarIcon),
            const SizedBox(width: GgComponent.searchBarGap),
            Expanded(child: Text(placeholder, overflow: TextOverflow.ellipsis, style: GgTextStyles.bodyB16Reg(lang).copyWith(color: GgComponent.searchBarPlaceholder))),
          ]),
        ),
      ),
    );
  }
}
