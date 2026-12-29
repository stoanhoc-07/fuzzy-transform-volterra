# Phụ lục B · Ký hiệu và thuật ngữ

[Mục lục](../README.md) · [Văn bản Raw](https://raw.githubusercontent.com/stoanhoc-07/fuzzy-transform-volterra/main/appendices/notation.md) · [Nguồn](../references.md)

<a id="tu-dien-tap"></a>

## Tập hợp và ánh xạ

| Ký hiệu | Cách đọc và ý nghĩa |
|---|---|
| $U$ | Tập nền (*universe of discourse*) gồm các đối tượng được xét |
| $\varnothing$, $x\in E$, $x\notin E$ | Tập rỗng, phần tử thuộc hoặc không thuộc $E$ |
| $E\subseteq U$, $U\setminus E$ | Tập con, phần bù của $E$ trong $U$ |
| $E\cap B$, $E\cup B$, $E\times B$ | Giao, hợp, tích Descartes gồm các cặp có thứ tự |
| $\mathcal P(U)$, $\mathbf 1_E$ | Tập tất cả các tập con và hàm chỉ thị của $E$ |
| $Y^X$, $f:X\to Y$, $x\mapsto f(x)$ | Tập các ánh xạ, một ánh xạ và ảnh của phần tử |
| $f(E)$, $f^{-1}(B)$, $f\vert_E$, $g\circ f$ | Ảnh, nghịch ảnh, hạn chế, hợp hai ánh xạ |
| $\forall$, $\exists$, $\exists!$, $\implies$, $\iff$ | Với mọi, tồn tại, tồn tại duy nhất, kéo theo, khi và chỉ khi |
| $[a,b]$, $(a,b)$, $[a,b)$, $(a,b]$ | Đoạn, khoảng mở và hai nửa khoảng, với $a<b$ |
| $\overline E^{\,X}$, $B_X(x,r)$ | Bao đóng trong $X$ và quả cầu mở tâm $x$ bán kính $r$ |
| $\sup E$, $\inf E$, $\max E$, $\min E$ | Cận trên đúng, cận dưới đúng, phần tử lớn nhất, phần tử nhỏ nhất |

<a id="tu-dien-ham"></a>

## Hàm, không gian và toán tử

| Ký hiệu | Tên gọi và quy ước |
|---|---|
| $C([a,b])$, $C^r([a,b])$ | Không gian các hàm thực liên tục, hoặc có đạo hàm liên tục đến cấp $r$, lấy một phía ở biên |
| $L^p([a,b])$, $L^2([a,b],A_i\,\mathrm dx)$ | Không gian các lớp hàm khả tích lũy thừa $p$ với $1\le p<\infty$ và trường hợp bình phương có trọng số |
| $\langle f,g\rangle_2$, $f\perp V$ | Tích vô hướng $\int_a^b fg$, trực giao với mọi phần tử của $V$ |
| $\operatorname{span}\{v_i\}$, $\dim V$ | Bao tuyến tính của một họ, số chiều của không gian |
| $\mathcal L(X,Y)$, $\mathrm{Id}_X$ | Không gian các toán tử tuyến tính bị chặn từ $X$ đến $Y$, ánh xạ đồng nhất trên $X$ |
| $\ker T$, $\operatorname{Im}T$ | Hạt nhân $\{x:Tx=0\}$ và ảnh $T(X)$ của toán tử |
| $E(f,V)_X$, $P_V$ | Khoảng cách từ $f$ đến tập $V$ theo chuẩn $X$, phép chiếu trực giao lên không gian con đóng $V$ của không gian Hilbert |
| $\omega_f(\delta)$, $\omega_f(\delta,\eta)$ | Môđun liên tục theo một biến và theo từng biến của hàm hai biến |
| $\mathcal P=(x_i)$, $h_i$, $H$ | Phép chia đoạn, độ dài $x_{i+1}-x_i$, độ mịn $\max_i h_i$ |
| $\Pi_{\mathcal P}$, $S_h$ | Toán tử nội suy trên phép chia, không gian hàm liên tục affine từng đoạn trên phép chia đều |
| $\delta_{ij}$, $\mathbf c^\top$, $\operatorname{diag}(d_i)$ | Ký hiệu Kronecker bằng 1 khi $i=j$ và 0 khi $i\ne j$, chuyển vị, ma trận đường chéo |

<a id="tu-dien-p06"></a>

## Đọc ký hiệu của Perfilieva (2006)

| Ký hiệu trong sách | Tên gọi và đối chiếu |
|---|---|
| $\mathcal F(U)=[0,1]^U$, $A(x)=\mu_A(x)$ | Các tập mờ trên $U$ và mức thuộc của $x$ |
| $\operatorname{hgt}A$, $\operatorname{core}A$ | Độ cao $\sup_x A(x)$ và lõi $\{A=1\}$ |
| $A_\alpha$, $A_\alpha^+$ | Lát cắt $\{A\ge\alpha\}$ và lát cắt mạnh $\{A>\alpha\}$ |
| $A_0^+$, $\operatorname{supp}_U A$ | Miền dương và bao đóng của nó trong $U$ khi đã có mêtric |
| $\mathcal A$, $x_i$, $A_i$ | Họ hàm cơ sở, điểm chia thứ $i$, hàm cơ sở thứ $i$ theo Definition 1 |
| $F_{\mathcal A}f$, $F_i[f]$ | Bộ hệ số P06 viết $F_n[f]$ trong (5), thành phần thứ $i$ trong (4) |
| $V_{\mathcal A}$, $Q_{\mathcal A}f$ | Không gian $FT(A_1,\ldots,A_n)$ ở (16), hàm $f_{F,n}$ ở (13) |
| $P=\{p_j\}$, $a_{ij}$, $d_i$ | Tập mẫu, mức thuộc $A_i(p_j)$, tổng $\sum_j a_{ij}$ của một hàng |
| $F_i^P$, $\widehat y_j$ | Thành phần rời rạc (21) và giá trị tái tạo (23) |
| $\wedge,\vee,*,\Rightarrow$ | Min, max, phép nhân trên dàn và phép dư liên hợp trong §5 |
| $F^\uparrow,F^\downarrow$, $\mathbf Q^\uparrow,\mathbf Q^\downarrow$ | Hai phép biến đổi trên dàn và hai vectơ tái tạo ở §§5–6 |

**Ký hiệu phụ thuộc ngữ cảnh.** Trong $A_\alpha$ chỉ số là mức cắt, còn trong $(A_i)_{i=1}^n$ chỉ số là số thứ tự hàm. Ký hiệu $A_0(z)$ ở phần hàm sinh chỉ hàm mẫu tại gốc, phân biệt với lát cắt $A_0=U$. Trong chương rời rạc, $P$ là tập điểm quan sát. Từ Chương 7, $P$ là ma trận tích phân. Tập nền $U$ khác vectơ hệ số $\mathbf U_h$.

Xem [bảng đối chiếu từng mục P06](../chapters/04-f-transform-1d.md#p06-map) và [phép biến đổi hai biến](../chapters/05-f-transform-2d.md#ft-hinh-chu-nhat).

## Ký hiệu cho bài toán Volterra (P24)

| Ký hiệu | Ý nghĩa thống nhất |
|---|---|
| $I=[a,b]$, $\Delta$ | Đoạn bất kỳ và miền tam giác Volterra |
| $n$, $h=(b-a)/(n-1)$, $t_i$ | Số nút (kể cả hai biên), bước lưới đều, nút thứ $i$ |
| $A_i$, $\mathcal A_h$, $\mathbf A(t)$ | Hàm cơ sở, phân hoạch mờ và vectơ cột các hàm cơ sở |
| $m_i=\int_I A_i$ | Khối lượng trọng số của $A_i$ |
| $F_i[f]$, $F_hf$ | Thành phần và vectơ cột phép biến đổi F trực tiếp |
| $R_h\mathbf c=\mathbf A^T\mathbf c$, $Q_h=R_hF_h$ | Toán tử tái tạo và phép xấp xỉ bằng biến đổi F ngược |
| $\Pi_h$, $\omega_f$ | Nội suy tuyến tính tại nút và môđun liên tục |
| $V,V_k$, $V_h,V_{k,h}$ | Toán tử Volterra đúng và toán tử xấp xỉ |
| $P=(p_{ij})$, $p_{ij}=\int_a^{t_j}A_i$ | Ma trận Volterra thuần, tam giác trên |
| $K=(K_{ij})$, $K_{ij}=F_{ij}[k]$ | Ma trận thành phần hai biến, chỉ số $i$ ứng với $t$, $j$ ứng với $s$ |
| $M_h=K\odot P^T$ | Ma trận Volterra có hạt nhân tác động lên vectơ cột, tam giác dưới |
| $\lambda$, $g$, $u$ | Tham số, hàm nguồn, nghiệm đúng |
| $\mathbf G=F_hg$, $\mathbf U_h$, $u_h=R_h\mathbf U_h$ | Vectơ nguồn, hệ số nghiệm rời rạc, nghiệm tái tạo |
| $B_h=\mathrm{Id}_n-\lambda M_h$, $\mathbf r_h$ | Ma trận hệ rời rạc và vectơ phần dư |
| $\lVert\cdot\rVert_\infty$, $\lVert T\rVert_{X\to Y}$ | Chuẩn cực đại (cần ghi miền khi mơ hồ) và chuẩn toán tử |
| $C$, $O(h^p)$ | Hằng số độc lập $h$ (ghi sự phụ thuộc khác) và đánh giá tiệm cận |

Vectơ là cột, chỉ số toán học bắt đầu từ 1. Trong ký hiệu của bài báo, $f_{iFT}=Q_hf$, $\mathcal V^n=V_h$ và $\widetilde u_n=u_h$. Ký hiệu $\ell=b-a$, $\mu_{ir}$ là mômen cấp $r$ tại nút $i$, $F_h^*$ dùng mẫu điểm tại biên. Chuẩn vectơ là max trị tuyệt đối, chuẩn ma trận cảm sinh là max tổng trị tuyệt đối trên hàng.

## Thuật ngữ

| Tiếng Anh | Tiếng Việt dùng thống nhất |
|---|---|
| fuzzy set | tập mờ |
| membership function | hàm thuộc |
| fuzzy partition | phân hoạch mờ |
| basic function | hàm cơ sở |
| support | giá (của hàm) |
| uniform triangular fuzzy partition | phân hoạch mờ tam giác đều |
| direct / inverse F-transform | phép biến đổi F trực tiếp / ngược |
| F-transform component | thành phần của phép biến đổi F |
| reconstruction | tái tạo |
| modulus of continuity | môđun liên tục |
| interpolation, approximation | nội suy, xấp xỉ |
| piecewise linear, bilinear | tuyến tính từng khúc, song tuyến tính |
| bounded / compact linear operator | toán tử tuyến tính bị chặn / compact |
| operator norm | chuẩn toán tử |
| integral kernel, source function | hạt nhân tích phân, hàm nguồn |
| Volterra integral equation of the second kind | phương trình tích phân Volterra loại hai |
| operational matrix | ma trận toán tử |
| Hadamard product | tích Hadamard |
| forward substitution | phương pháp thế tiến |
| consistency, stability, convergence | tính nhất quán, tính ổn định, sự hội tụ |
| convergence order, residual | bậc hội tụ, phần dư |
| quadrature, computational complexity | cầu phương số, độ phức tạp tính toán |

## Các ký hiệu dùng khi thực nghiệm

| Ký hiệu | Ý nghĩa |
|---|---|
| $\omega(f,\delta)$, $M_w[f]$ | Môđun liên tục và trung bình có trọng số $\int fw/\int w$ |
| $T_h[\varphi]$, $W=(w_{ji})$ | Quy tắc hình thang tổ hợp và ma trận trọng số $(P^T=W)$ |
| $\theta_i$ | $\theta_1=+1$, $\theta_n=-1$, còn lại $0$ (độ lệch nút biên) |
| $\Theta(t)$ | $u'(t)-\lambda k(t,t)u(t)$ (Chương 6) |
| $S$, $q$ | Ma trận cầu phương thưa và số điểm Gauss mỗi ô (Chương 9) |
| $\mathsf T$ | Tập bài toán kiểm thử P1–P8 (Chương 6) |
| $\mathrm{Id}$ | Toán tử hoặc ma trận đồng nhất |

## Đổi chỉ số khi đọc các tài liệu

| Quy ước ghi trong đề cương | Chỉ số | Bước |
|---|---|---|
| P24 và sách này | $t_1,\ldots,t_n$ | $(b-a)/(n-1)$ |
| Pham–Perfilieva | $x_0,\ldots,x_n$ | $(b-a)/n$ |
| Zeinali | $x_0=x_1$ và $x_{n+1}=x_n$ | Đếm các khoảng có độ dài dương |

Hai hàng sau là chỉ dẫn tra cứu từ kế hoạch. Kiểm tra lại định nghĩa trong đúng ấn bản khi trích dẫn. Trong mã, chỉ số bắt đầu từ 0 và $N=n-1$ là số khoảng. Ký hiệu $q$ trong chứng minh ổn định là một tham số thực, khác số điểm Gauss ở Chương 9.

## Ký hiệu trong so sánh chi phí

Với $f\ge0$, $g>0$ kể từ một chỉ số, các điều kiện trong bảng được hiểu là đúng với mọi $n$ đủ lớn. Xem [bài về tỉ số](../chapters/09-complexity.md#so-sanh-chi-phi).

| Ký hiệu | Cách đọc và ý nghĩa |
|---|---|
| $f=O(g)$ | O lớn, $f(n)\le Cg(n)$ với hằng $C>0$ |
| $f=o(g)$ | o nhỏ, $f(n)<\varepsilon g(n)$ với mỗi $\varepsilon>0$, ngưỡng có thể phụ thuộc $\varepsilon$ |
| $f=\Theta(g)$ | Cùng bậc, $cg(n)\le f(n)\le Cg(n)$ với $0<c\le C$ |
| $\lfloor x\rfloor,\ \lceil x\rceil$ | Phần nguyên dưới và trên, làm tròn về $-\infty$ và $+\infty$ |
| $N,n,q$ | Số đoạn, số nút $n=N+1$, số điểm Gauss mỗi đoạn trong Chương 9 |
| $\delta,D_N$ | Dung sai và cận trên sai số đều trong thí nghiệm P4 ở Chương 10 |
